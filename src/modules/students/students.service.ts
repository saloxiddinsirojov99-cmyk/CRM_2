import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { join } from 'path';
import * as fs from 'fs/promises';
import { randomUUID } from 'crypto';
import { extname } from 'path';

@Injectable()
export class StudentsService {
  constructor(private prisma: PrismaService) {}

  private async saveFile(file: Express.Multer.File | null): Promise<string | null> {
    if (!file) return null;

    const uploadDir = join(process.cwd(), 'uploads', 'students');
    await fs.mkdir(uploadDir, { recursive: true });

    const fileName = `${randomUUID()}${extname(file.originalname)}`;
    const filePath = join(uploadDir, fileName);

    await fs.writeFile(filePath, file.buffer);

    return `/modules/students/${fileName}`;
  }

  async create(payload: CreateStudentDto, photo?: Express.Multer.File) {
    const existing = await this.prisma.student.findFirst({
      where: { OR: [{ email: payload.email }, { phone: payload.phone }] },
    });

    if (existing) {
      throw new ConflictException('Email yoki telefon raqami allaqachon mavjud');
    }

    let photoUrl: string | null = null;
    if (photo) {
      photoUrl = await this.saveFile(photo);
    }

    return this.prisma.student.create({
      data: {
        ...payload,
        password: payload.password,
        photo: photoUrl,
        status: payload.status || 'active',
      },
    });
  }

  async findAll() {
    return this.prisma.student.findMany({
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone: true,
        birth_date: true,
        address: true,
        photo: true,
        status: true
      },
    });
  }

  async findOne(id: number) {
    const student = await this.prisma.student.findUnique({
      where: { id },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone: true,
        birth_date: true,
        address: true,
        photo: true,
        status: true
      },
    });

    if (!student) {
      throw new NotFoundException('Talaba topilmadi');
    }

    return student;
  }

  async update(id: number, dto: UpdateStudentDto, photo?: Express.Multer.File) {
    const existing = await this.findOne(id);

    let photoUrl: string | null = existing.photo;

    if (photo) {
      photoUrl = await this.saveFile(photo);
      if (existing.photo) {
        const oldPath = join(process.cwd(), existing.photo.replace(/^\//, ''));
        await fs.unlink(oldPath).catch(() => {});
      }
    }

    return this.prisma.student.update({
      where: { id },
      data: {
        ...dto,
        photo: photoUrl,
      },
    });
  }

  async remove(id: number) {
    const student = await this.findOne(id);

    if (student.photo) {
      const filePath = join(process.cwd(), student.photo.replace(/^\//, ''));
      await fs.unlink(filePath).catch(() => {});
    }

    return this.prisma.student.delete({ where: { id } });
  }
}