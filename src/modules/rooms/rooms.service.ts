import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';

@Injectable()
export class RoomsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateRoomDto) {
    try {
      return await this.prisma.room.create({
        data: {
          name: dto.name.trim(),
        },
      });
    } catch (error) {
      if (error.code === 'P2002') {
        throw new ConflictException(`"${dto.name}" nomli xona allaqachon mavjud`);
      }
      throw error;
    }
  }

  async findAll() {
    return this.prisma.room.findMany({
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        created_at: true,
        update_at: true,
        _count: {
          select: { groups: true }, 
        },
      },
    });
  }

  async findOne(id: number) {
    const room = await this.prisma.room.findUnique({
      where: { id },
      include: {
        groups: {
          select: { id: true, name: true }, 
        },
      },
    });

    if (!room) {
      throw new NotFoundException(`ID ${id} bolgan xona topilmadi`);
    }

    return room;
  }

  async update(id: number, dto: UpdateRoomDto) {
    const existing = await this.prisma.room.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`ID ${id} bolgan xona topilmadi`);
    }

    if (!dto.name) {
      return existing; 
    }

    try {
      return await this.prisma.room.update({
        where: { id },
        data: {
          name: dto.name.trim(),
          update_at: new Date(),
        },
      });
    } catch (error) {
      if (error.code === 'P2002') {
        throw new ConflictException(`"${dto.name}" nomli xona allaqachon mavjud`);
      }
      throw error;
    }
  }

  // rooms.service.ts

async remove(id: number) {
  const existing = await this.prisma.room.findUnique({ where: { id } });
  if (!existing) {
    throw new NotFoundException(`ID ${id} bo‘lgan xona topilmadi`);
  }
  await this.prisma.room.update({
    where: { id },
    data: {
      isActive: false,
      update_at: new Date(), 
    },
  });

  return {
    message: `Xona (ID: ${id}, nomi: ${existing.name}) faoliyati toxtatildi (inactive)`,
    id,
    wasActive: existing.isActive,
  };
}
}