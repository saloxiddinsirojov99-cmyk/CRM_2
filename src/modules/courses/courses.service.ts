import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateCourseDto) {
    const existing = await this.prisma.course.findUnique({
      where: { name: dto.name },
    });

    if (existing) {
      throw new ConflictException('Bu kurs mavjud');
    }

    return this.prisma.course.create({
      data: {
        ...dto,
        status: dto.status || 'active',
      },
    });
  }

  async findAll() {
    return this.prisma.course.findMany({
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        duration_month: true,
        duration_hours: true,
        level: true,
        status: true,
        created_at: true,
        update_at: true,
      },
    });
  }

  async findOne(id: number) {
    const course = await this.prisma.course.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        duration_month: true,
        duration_hours: true,
        level: true,
        status: true,
        created_at: true,
        update_at: true,
      },
    });

    if (!course) {
      throw new NotFoundException('Kurs topilmadi');
    }

    return course;
  }

  async update(id: number, dto: UpdateCourseDto) {
    await this.findOne(id);

    if (dto.name) {
      const nameExists = await this.prisma.course.findFirst({
        where: { name: dto.name, id: { not: id } },
      });

      if (nameExists) {
        throw new ConflictException('Bu nomdagi kurs allaqachon mavjud');
      }
    }

    return this.prisma.course.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.course.delete({ where: { id } });
  }
}