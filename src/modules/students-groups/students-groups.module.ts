import { Module } from '@nestjs/common';
import { StudentGroupController } from './students-groups.controller';
import { StudentGroupService } from './students-groups.service';
import { PrismaService } from 'src/core/database/prisma.service';

@Module({
  controllers: [StudentGroupController],
  providers: [StudentGroupService, PrismaService],
})
export class StudentGroupModule {}