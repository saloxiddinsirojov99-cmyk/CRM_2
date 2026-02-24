import { Module } from '@nestjs/common';
import { TeachersController } from './teachers.controller';
import { TeachersService } from './teachers.service';
import { PrismaService } from 'src/core/database/prisma.service';
import { AuthModule } from '../auth/auth.module';
import { AuthService } from '../auth/auth.service';

@Module({
  imports: [AuthModule],
  controllers: [TeachersController],
  providers: [TeachersService, PrismaService,AuthService],
  exports: [TeachersService],
})
export class TeachersModule {}