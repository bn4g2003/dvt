import { Injectable, NotFoundException, ForbiddenException, Inject, forwardRef } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfigService } from '@nestjs/config';
import { Cv } from '../../entities/cv.entity';
import { CvParsed } from '../../entities/cv-parsed.entity';
import { SkillsService } from '../skills/skills.service';
import { ApplicationsService } from '../applications/applications.service';
import * as path from 'path';
import * as fs from 'fs';
import FormData = require('form-data');

@Injectable()
export class CvService {
  constructor(
    @InjectRepository(Cv)
    private cvRepository: Repository<Cv>,
    @InjectRepository(CvParsed)
    private cvParsedRepository: Repository<CvParsed>,
    private skillsService: SkillsService,
    private configService: ConfigService,
    @Inject(forwardRef(() => ApplicationsService))
    private applicationsService: ApplicationsService,
  ) { }

  async upload(userId: string, file: Express.Multer.File) {
    // Save file
    const uploadDir = path.join(process.cwd(), 'uploads', 'cvs');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const filename = `${Date.now()}-${file.originalname}`;
    const filePath = path.join(uploadDir, filename);
    fs.writeFileSync(filePath, file.buffer);

    // Determine file type
    const ext = path.extname(file.originalname).toLowerCase();
    let fileType = 'pdf';
    if (['.doc', '.docx'].includes(ext)) fileType = 'docx';
    if (['.png', '.jpg', '.jpeg'].includes(ext)) fileType = 'image';

    // Create CV record
    const cv = this.cvRepository.create({
      userId,
      filename: file.originalname,
      fileUrl: `/uploads/cvs/${filename}`,
      fileType,
    });

    // Set as default if first CV
    const existingCvs = await this.cvRepository.count({ where: { userId } });
    if (existingCvs === 0) {
      cv.isDefault = true;
    }

    const savedCv = await this.cvRepository.save(cv);

    // TRIGGER background parsing immediately
    this.processCvBackground(savedCv.id, filePath).catch((err) => {
      console.error(`Automatic background parsing failed for CV ${savedCv.id}:`, err);
    });

    return {
      message: 'Upload CV thành công. Hệ thống đang phân tích CV của bạn...',
      cv: {
        id: savedCv.id,
        filename: savedCv.filename,
        fileUrl: savedCv.fileUrl,
      },
    };
  }

  async parseCvManual(cvId: string, companyUserId: string) {
    const cv = await this.cvRepository.findOne({
      where: { id: cvId },
      relations: ['parsed'],
    });

    if (!cv) {
      throw new NotFoundException('CV không tồn tại');
    }

    if (cv.parsed) {
      return { message: 'CV đã được phân tích trước đó', cv };
    }

    const uploadDir = path.join(process.cwd(), 'uploads', 'cvs');
    // We need to find the actual file on disk. The fileUrl is /uploads/cvs/filename
    const filename = path.basename(cv.fileUrl);
    const filePath = path.join(uploadDir, filename);

    if (!fs.existsSync(filePath)) {
      throw new NotFoundException('File CV gốc không tồn tại trên hệ thống');
    }

    // Trigger background process
    this.processCvBackground(cvId, filePath).catch((err) => {
      console.error(`Manual background parsing failed for CV ${cvId}:`, err);
    });

    return {
      message: 'Đã bắt đầu quá trình phân tích AI...',
      cvId,
    };
  }

  private async processCvBackground(cvId: string, filePath: string) {
    try {
      console.log(`Starting background parsing for CV: ${cvId}`);
      const parsedData = await this.parseWithNer(filePath);

      // Save parsed data
      const cvParsed = this.cvParsedRepository.create({
        cvId: cvId,
        ...parsedData,
      });
      await this.cvParsedRepository.save(cvParsed);

      // Map skills
      if (parsedData.skills?.length) {
        const skills = await this.skillsService.findOrCreate(parsedData.skills);
        const cv = await this.cvRepository.findOne({ where: { id: cvId } });
        if (cv) {
          cv.skills = skills;
          await this.cvRepository.save(cv);
        }
      }

      // Recalculate match scores for applications using this CV
      await this.applicationsService.recalculateMatchScores(cvId);
      console.log(`Finished background parsing and score update for CV: ${cvId}`);
    } catch (error) {
      console.error(`Error in processCvBackground for CV ${cvId}:`, error);
    }
  }

  private async parseWithNer(filePath: string): Promise<any> {
    const nerUrl = this.configService.get('NER_SERVICE_URL') || 'http://localhost:8000';
    const axios = require('axios');

    try {
      const formData = new FormData();
      formData.append('file', fs.createReadStream(filePath));

      console.log(`[NER] Preparing to call: ${nerUrl}/extract`);

      const response = await axios.post(`${nerUrl}/extract`, formData, {
        headers: formData.getHeaders(),
        timeout: 90000,
        maxContentLength: Infinity,
        maxBodyLength: Infinity,
      });

      const result = response.data;
      console.log(`[NER] Received response from service. Success: ${result.success}`);
      console.log(`[NER] Full response:`, JSON.stringify(result, null, 2));

      if (!result.success || !result.data) {
        console.warn('[NER] missing data or success is false:', result.error || 'Unknown error');
        return this.getEmptyParsedData();
      }

      const data = result.data;
      const raw = result.raw_entities || {};

      const cleanArray = (arr: any) => (Array.isArray(arr) ? arr.filter(v => v && typeof v === 'string').map(v => v.trim()) : []);
      const joinArray = (arr: any, sep = ' ') => cleanArray(arr).join(sep) || null;

      return {
        name: joinArray(data.name),
        email: joinArray(data.email),
        phone: joinArray(data.phone),
        location: joinArray(data.location, ', '),
        positions: cleanArray(data.position),
        organizations: cleanArray(data.organization),
        years: cleanArray(raw.YEAR),
        skills: cleanArray(data.skills),
        degrees: cleanArray(data.education?.degrees),
        schools: cleanArray(data.education?.schools),
        experience: data.experience || [],
        rawData: result,
      };
    } catch (error) {
      console.error('[NER] error during parsing:', error.message || error);
      return this.getEmptyParsedData();
    }
  }

  private getEmptyParsedData() {
    return {
      name: null,
      email: null,
      phone: null,
      location: null,
      positions: [],
      organizations: [],
      skills: [],
      degrees: [],
      schools: [],
    };
  }

  async findByUser(userId: string) {
    const cvs = await this.cvRepository.find({
      where: { userId },
      relations: ['parsed', 'skills'],
      order: { uploadedAt: 'DESC' },
    });

    return {
      data: cvs.map((cv) => ({
        ...cv,
        skills: cv.skills?.map((s) => s.name) || [],
      })),
    };
  }

  async findById(id: string, userId?: string): Promise<Cv> {
    const cv = await this.cvRepository.findOne({
      where: { id },
      relations: ['parsed', 'skills'],
    });

    if (!cv) {
      throw new NotFoundException('CV không tồn tại');
    }

    if (userId && cv.userId !== userId) {
      throw new ForbiddenException('Bạn không có quyền xem CV này');
    }

    return cv;
  }

  async setDefault(userId: string, id: string): Promise<Cv> {
    const cv = await this.findById(id, userId);

    // Remove default from other CVs
    await this.cvRepository.update({ userId }, { isDefault: false });

    // Set this CV as default
    cv.isDefault = true;
    return this.cvRepository.save(cv);
  }

  async delete(userId: string, id: string): Promise<void> {
    const cv = await this.findById(id, userId);
    await this.cvRepository.remove(cv);
  }

  async getDefaultCv(userId: string): Promise<Cv | null> {
    return this.cvRepository.findOne({
      where: { userId, isDefault: true },
      relations: ['skills'],
    });
  }
}
