import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { StudentGroupService } from './students-groups.service';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/core/guard/jwt.guard';
import { RolesGuard } from 'src/core/guard/role.guard';
import { Roles } from 'src/core/guard/roles.decorator';
import { Role } from '@prisma/client';

class CreateStudentGroupDto {
  student_id: number;
  group_id: number;
}

@ApiBearerAuth()
@ApiTags('student-group')
@Controller('student-group')
export class StudentGroupController {
  constructor(private readonly studentGroupService: StudentGroupService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPER_ADMIN')
  @ApiOperation({ summary: `${Role.SUPERADMIN}/${Role.ADMIN}` })
  @ApiBody({ type: CreateStudentGroupDto })
  async create(@Body() data: { student_id: number; group_id: number }) {
    return this.studentGroupService.create(data);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: `${Role.SUPERADMIN}/${Role.ADMIN}` })
  async findAll() {
    return this.studentGroupService.findAll();
  }
}