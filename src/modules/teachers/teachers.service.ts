import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { join } from 'path';
import * as fs from 'fs/promises';
import { randomUUID } from 'crypto';
import { extname } from 'path';
import { AuthService } from '../auth/auth.service';

@Injectable()
export class TeachersService {
  constructor(
  private prisma: PrismaService,
  private authService: AuthService,  
) {}
  private async saveFile(file: Express.Multer.File | null): Promise<string | null> {
      if (!file) return null;
  
      const uploadDir = join(process.cwd(), 'modules', 'teachers');
      await fs.mkdir(uploadDir, { recursive: true });
  
      const fileName = `${randomUUID()}${extname(file.originalname)}`;
      const filePath = join(uploadDir, fileName);
  
      await fs.writeFile(filePath, file.buffer);
  
      return `/modules/teachers/${fileName}`;
    }

  async create(dto: CreateTeacherDto) {
    const hashedPassword = await this.authService.hashPassword(dto.password);

    const teacher = await this.prisma.teacher.create({
      data: {
        first_name: dto.firstName,
        last_name: dto.lastName,
        email: dto.email,
        password: hashedPassword,
        phone: dto.phone ?? null,
        address: dto.address ?? null,
        photo: dto.photo,
      },
    });

    return { id: teacher.id, email: teacher.email, message: 'Teacher yaratildi' };
  }

  async findAll() {
    return this.prisma.teacher.findMany({
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone: true,
        address: true,
        photo: true,
        status: true,
        created_at: true,
        update_at: true,
        groups: true, 
      },
    });
  }

  async findOne(id: number) {
    const teacher = await this.prisma.teacher.findUnique({
      where: { id },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone: true,
        address: true,
        photo: true,
        status: true,
        created_at: true,
        update_at: true,
        groups: true,
      },
    });

    if (!teacher) {
      throw new NotFoundException('Oqituvchi topilmadi');
    }

    return teacher;
  }

  async update(id: number, dto: UpdateTeacherDto, photo?: Express.Multer.File) {
    const existing = await this.findOne(id);

    let photoUrl: string | null = existing.photo;

    if (photo) {
      photoUrl = await this.saveFile(photo);
      if (existing.photo) {
        const oldPath = join(process.cwd(), existing.photo.replace(/^\//, ''));
      }
    }

    return this.prisma.teacher.update({
      where: { id },
      data: {
        ...dto,
        photo: photoUrl,
      },
    });
  }

async remove(id: number) {
  const existing = await this.prisma.teacher.findUnique({ where: { id } });
  if (!existing) {
    throw new NotFoundException(`ID ${id} bolgan oqituvchi topilmadi`);
  }
  await this.prisma.teacher.update({
    where: { id },
    data: {
      isActive: false,
      update_at: new Date(), 
    },
  });

  return {
    message: `Oqituvchi (ID: ${id}, ${existing.first_name} ${existing.last_name}) toxtatildi`,
    id,
    wasActive: existing.isActive,
  };
}
}