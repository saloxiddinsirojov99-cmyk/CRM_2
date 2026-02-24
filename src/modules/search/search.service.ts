import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';

@Injectable()
export class SearchService {
  constructor(private prisma: PrismaService) {}

  
  async searchTeachersByName(name: string) {
    return await this.prisma.teacher.findMany({
      where: {
        OR: [
          {
            first_name: {
              contains: name,
              mode: 'insensitive',
            },
          },
          {
            last_name: {
              contains: name,
              mode: 'insensitive',
            },
          },
        ],
      },
      include: {
        groups: {
          include: {
            courses: true,
            rooms: true,
          },
        },
      },
    });
  }

  async searchStudentById(studentId: number) {
    const student = await this.prisma.student.findUnique({
      where: { id: studentId },
      include: {
        studentGroups: {
          include: {
            groups: {
              include: {
                courses: true,
                teachers: true,
                rooms: true,
              },
            },
          },
        },
      },
    });

    if (!student) {
      throw new NotFoundException(`Student with ID ${studentId} not found`);
    }

    return student;
  }


  async searchStudentByEmail(email: string) {
    const student = await this.prisma.student.findUnique({
      where: { email },
      include: {
        studentGroups: {
          include: {
            groups: {
              include: {
                courses: true,
                teachers: true,
                rooms: true,
              },
            },
          },
        },
      },
    });

    if (!student) {
      throw new NotFoundException(`Student with email ${email} not found`);
    }

    return student;
  }


  async getTeacherGroups(teacherId: number) {
    const teacher = await this.prisma.teacher.findUnique({
      where: { id: teacherId },
      include: {
        groups: {
          include: {
            courses: true,
            rooms: true,
            studentGroups: {
              include: {
                students: true,
              },
            },
          },
        },
      },
    });

    if (!teacher) {
      throw new NotFoundException(`Teacher with ID ${teacherId} not found`);
    }

    return teacher;
  }


  async getStudentsByRoomId(roomId: number) {
    const room = await this.prisma.room.findUnique({
      where: { id: roomId },
      include: {
        groups: {
          include: {
            studentGroups: {
              include: {
                students: true,
              },
            },
          },
        },
      },
    });

    if (!room) {
      throw new NotFoundException(`Room with ID ${roomId} not found`);
    }

    const studentMap = new Map();
    room.groups.forEach((group) => {
      group.studentGroups.forEach((studentGroup) => {
        studentMap.set(studentGroup.students.id, studentGroup.students);
      });
    });

    return {
      room: {
        id: room.id,
        name: room.name,
      },
      students: Array.from(studentMap.values()),
      total_students: studentMap.size,
    };
  }
}
