import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Company } from '../../entities/company.entity';
import { UpdateCompanyDto } from './dto/update-company.dto';

@Injectable()
export class CompaniesService {
  constructor(
    @InjectRepository(Company)
    private companiesRepository: Repository<Company>,
  ) { }

  async findById(id: string): Promise<Company> {
    const company = await this.companiesRepository.findOne({
      where: { id },
      relations: ['jobs'],
    });
    if (!company) {
      throw new NotFoundException('Công ty không tồn tại');
    }
    return company;
  }

  async findByUserId(userId: string): Promise<Company> {
    const company = await this.companiesRepository.findOne({
      where: { userId },
    });
    if (!company) {
      throw new NotFoundException('Công ty không tồn tại');
    }
    return company;
  }

  async update(userId: string, updateDto: UpdateCompanyDto): Promise<Company> {
    const company = await this.findByUserId(userId);
    Object.assign(company, updateDto);
    return this.companiesRepository.save(company);
  }

  async findAll(page = 1, limit = 10) {
    const query = this.companiesRepository
      .createQueryBuilder('company')
      .leftJoinAndSelect('company.jobs', 'job', 'job.isActive = :isActive', { isActive: true })
      .loadRelationCountAndMap('company.jobCount', 'company.jobs', 'job', (qb) =>
        qb.where('job.isActive = :isActive', { isActive: true })
      )
      .orderBy('company.createdAt', 'DESC');

    const [data, total] = await Promise.all([
      query.skip((page - 1) * limit).take(limit).getMany(),
      query.getCount(),
    ]);

    return {
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
