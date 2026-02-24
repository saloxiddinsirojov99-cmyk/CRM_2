import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';

@Injectable()
export class StudentGroupService {
  constructor(private prisma: PrismaService) {}

  async create(data: { student_id: number; group_id: number }) {
    const student = await this.prisma.student.findUnique({
      where: { id: data.student_id },
    });
    if (!student) throw new NotFoundException('Talaba topilmadi');

    const group = await this.prisma.group.findUnique({
      where: { id: data.group_id },
    });
    if (!group) throw new NotFoundException('Guruh topilmadi');

    const existing = await this.prisma.studentGroup.findFirst({
      where: {
        student_id: data.student_id,
        group_id: data.group_id,
      },
    });
    if (existing) {
      throw new BadRequestException('Bu talaba allaqachon shu guruhda');
    }

    return this.prisma.studentGroup.create({
      data: {
        student_id: data.student_id,
        group_id: data.group_id,
        status: 'active',
      },
      include: {
        students: { select: { id: true, first_name: true, last_name: true } },
        groups: { select: { id: true, name: true } },
      },
    });
  }

  async findAll() {
    return this.prisma.studentGroup.findMany({
      include: {
        students: {
          select: {
            id: true,
            first_name: true,
            last_name: true,
            email: true,
          },
        },
        groups: {
          select: {
            id: true,
            name: true,
            description: true,
          },
        },
      },
      orderBy: { created_at: 'desc' },
    });
  }
}