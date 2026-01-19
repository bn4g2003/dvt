import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CvService } from './cv.service';
import { CvController } from './cv.controller';
import { Cv } from '../../entities/cv.entity';
import { CvParsed } from '../../entities/cv-parsed.entity';
import { SkillsModule } from '../skills/skills.module';
import { ApplicationsModule } from '../applications/applications.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Cv, CvParsed]),
    SkillsModule,
    forwardRef(() => ApplicationsModule),
  ],
  controllers: [CvController],
  providers: [CvService],
  exports: [CvService],
})
export class CvModule { }
