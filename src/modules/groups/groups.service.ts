import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateGroupDto } from './dto/create.group.dto';
import { UpdateGroupDto } from './dto/update.group.dto';
import { GroupStatus } from '@prisma/client';


@Injectable()
export class GroupsService {
    constructor(private prisma: PrismaService) { }

    async create(createGroupDto: CreateGroupDto) {
        const existingGroup = await this.prisma.group.findFirst({
            where: { name: createGroupDto.name },
        });

        if (existingGroup) {
            throw new BadRequestException('Group name already exists');
        }

        const [course, teacher, room] = await Promise.all([
            this.prisma.course.findUnique({ where: { id: createGroupDto.course_id } }),
            this.prisma.teacher.findUnique({ where: { id: createGroupDto.teacher_id } }),
            this.prisma.room.findUnique({ where: { id: createGroupDto.room_id } }),
        ]);

        if (!course) {
            throw new BadRequestException('Course not found');
        }
        if (!teacher) {
            throw new BadRequestException('Teacher not found');
        }
        if (!room) {
            throw new BadRequestException('Room not found');
        }

        return this.prisma.group.create({
            data: {
                name: createGroupDto.name,
                description: createGroupDto.description,
                course_id: createGroupDto.course_id,
                teacher_id: createGroupDto.teacher_id,
                room_id: createGroupDto.room_id,
                start_date: new Date(createGroupDto.start_date),
                week_day: createGroupDto.week_day,
                start_time: createGroupDto.start_time,
                max_student: createGroupDto.max_student,
            },
            include: {
                courses: true,
                teachers: true,
                rooms: true,
            },
        });
    }

    async findAll() {
        return this.prisma.group.findMany({
            select: {
                id: true,
                name: true,
                description: true,
                course_id: true,
                teacher_id: true,
                room_id: true,
                start_date: true,
                week_day: true,
                start_time: true,
                max_student: true,
                status: true,
                created_at: true,
                update_at: true,
                courses: {
                    select: {
                        id: true,
                        name: true,
                        level: true,
                    },
                },
                teachers: {
                    select: {
                        id: true,
                        first_name: true,
                        last_name: true,
                        email: true,
                        phone: true,
                    },
                },
                rooms: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
            },
        });
    }

    async findOne(id: number) {
        const group = await this.prisma.group.findUnique({
            where: { id },
            include: {
                courses: true,
                teachers: true,
                rooms: true,
                studentGroups: {
                    include: {
                        students: {
                            select: {
                                id: true,
                                first_name: true,
                                last_name: true,
                                email: true,
                                phone: true,
                                birth_date: true,
                                address: true,
                                photo: true,
                                status: true,
                            },
                        },
                    },
                },
            },
        });

        if (!group) {
            throw new BadRequestException('Group not found');
        }

        return group;
    }

    async findByName(name: string) {
        const group = await this.prisma.group.findFirst({
            where: { name },
            include: {
                courses: true,
                teachers: true,
                rooms: true,
                studentGroups: {
                    include: {
                        students: {
                            select: {
                                id: true,
                                first_name: true,
                                last_name: true,
                                email: true,
                                phone: true,
                                birth_date: true,
                                address: true,
                                photo: true,
                                status: true,
                            },
                        },
                    },
                },
            },
        });

        if (!group) {
            throw new BadRequestException('Group not found');
        }

        return group;
    }

    async update(id: number, updateGroupDto: UpdateGroupDto) {
        const group = await this.prisma.group.findUnique({ where: { id } });

        if (!group) {
            throw new BadRequestException('Group not found');
        }

        if (updateGroupDto.name && updateGroupDto.name !== group.name) {
            const existingGroup = await this.prisma.group.findFirst({
                where: { name: updateGroupDto.name },
            });
            if (existingGroup) {
                throw new BadRequestException('Group name already exists');
            }
        }

        if (updateGroupDto.course_id && updateGroupDto.course_id !== group.course_id) {
            const course = await this.prisma.course.findUnique({
                where: { id: updateGroupDto.course_id },
            });
            if (!course) {
                throw new BadRequestException('Course not found');
            }
        }

        if (updateGroupDto.teacher_id && updateGroupDto.teacher_id !== group.teacher_id) {
            const teacher = await this.prisma.teacher.findUnique({
                where: { id: updateGroupDto.teacher_id },
            });
            if (!teacher) {
                throw new BadRequestException('Teacher not found');
            }
        }

        if (updateGroupDto.room_id && updateGroupDto.room_id !== group.room_id) {
            const room = await this.prisma.room.findUnique({
                where: { id: updateGroupDto.room_id },
            });
            if (!room) {
                throw new BadRequestException('Room not found');
            }
        }

        const updateData: any = {
            update_at: new Date(),
        };

        if (updateGroupDto.name) updateData.name = updateGroupDto.name;
        if (updateGroupDto.description) updateData.description = updateGroupDto.description;
        if (updateGroupDto.course_id) updateData.course_id = updateGroupDto.course_id;
        if (updateGroupDto.teacher_id) updateData.teacher_id = updateGroupDto.teacher_id;
        if (updateGroupDto.room_id) updateData.room_id = updateGroupDto.room_id;
        if (updateGroupDto.start_date) updateData.start_date = new Date(updateGroupDto.start_date);
        if (updateGroupDto.week_day) updateData.week_day = updateGroupDto.week_day;
        if (updateGroupDto.start_time) updateData.start_time = updateGroupDto.start_time;
        if (updateGroupDto.max_student) updateData.max_student = updateGroupDto.max_student;
        if (updateGroupDto.status) updateData.status = updateGroupDto.status;

        return this.prisma.group.update({
            where: { id },
            data: updateData,
            include: {
                courses: true,
                teachers: true,
                rooms: true,
                studentGroups: {
                    include: {
                        students: true,
                    },
                },
            },
        });
    }

    async remove(id: number) {
        const group = await this.prisma.group.findUnique({ where: { id } });

        if (!group) {
            throw new BadRequestException('Group not found');
        }

        return this.prisma.group.update({
            where: { id },
            data: {
                status: GroupStatus.planned,
                update_at: new Date(),
            },
            include: {
                courses: true,
                teachers: true,
                rooms: true,
            },
        });
    }

    async searchByGroupName(name: string) {
        const groups = await this.prisma.group.findMany({
            where: {
                name: {
                    contains: name,
                    mode: 'insensitive',
                },
            },
            include: {
                courses: {
                    select: {
                        id: true,
                        name: true,
                        level: true,
                    },
                },
                teachers: {
                    select: {
                        id: true,
                        first_name: true,
                        last_name: true,
                        email: true,
                        phone: true,
                    },
                },
                rooms: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                studentGroups: {
                    include: {
                        students: {
                            select: {
                                id: true,
                                first_name: true,
                                last_name: true,
                                email: true,
                                phone: true,
                                birth_date: true,
                                address: true,
                                photo: true,
                                status: true,
                                created_at: true,
                                update_at: true,
                            },
                        },
                    },
                },
            },
        });

        if (groups.length === 0) {
            throw new BadRequestException('No groups found matching the search criteria');
        }

        return groups;
    }
}
