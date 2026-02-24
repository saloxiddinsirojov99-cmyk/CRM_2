import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  NotFoundException,
  ConflictException,
  Put,
} from '@nestjs/common';
import { TeachersService } from './teachers.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { JwtAuthGuard } from 'src/core/guard/jwt.guard';
import { RolesGuard } from 'src/core/guard/role.guard';
import { Roles } from 'src/core/guard/roles.decorator';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { Role } from '@prisma/client';

@ApiTags('teachers')
@ApiBearerAuth() 
@Controller('teachers')
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(`${Role.ADMIN}`, `${Role.SUPERADMIN}`)
  @ApiOperation({ summary:  `${Role.SUPERADMIN}/${Role.ADMIN}` })
 
  async create(@Body() dto: CreateTeacherDto) {
    try {
      return await this.teachersService.create(dto);
    } catch (error) {
      if (error.code === 'P2002') {
        throw new ConflictException(`"${dto.email}" email allaqachon mavjud`);
      }
      throw error;
    }
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPERADMIN', 'TEACHER') 
  @ApiOperation({ summary: `${Role.SUPERADMIN}/${Role.ADMIN}/${Role.TEACHER}` })
  async findAll() {
    return this.teachersService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPERADMIN', 'TEACHER')
  @ApiOperation({ summary: `${Role.SUPERADMIN}/${Role.ADMIN}/${Role.TEACHER}` })
  @ApiParam({ name: 'id', description: 'Oqituvchi IDsi', example: 1 })
  async findOne(@Param('id') id: string) {
    const teacher = await this.teachersService.findOne(+id);
    if (!teacher) {
      throw new NotFoundException(`ID ${id} bolgan oqituvchi topilmadi`);
    }
    return teacher;
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPERADMIN')
  @ApiOperation({ summary: `${Role.SUPERADMIN}/${Role.ADMIN}` })
  @ApiParam({ name: 'id', example: 1 })
  async update(@Param('id') id: string, @Body() dto: UpdateTeacherDto) {
    const existing = await this.teachersService.findOne(+id);
    if (!existing) {
      throw new NotFoundException(`ID ${id} bolgan oqituvchi topilmadi`);
    }

    try {
      return await this.teachersService.update(+id, dto);
    } catch (error) {
      if (error.code === 'P2002') {
        throw new ConflictException(`Yangilangan email allaqachon mavjud`);
      }
      throw error;
    }
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPERADMIN')
  @ApiOperation({
    summary: `${Role.SUPERADMIN}/${Role.ADMIN}`,
  })
  @ApiParam({ name: 'id', example: 1 })
  async remove(@Param('id') id: string) {
    const existing = await this.teachersService.findOne(+id);
    if (!existing) {
      throw new NotFoundException(`ID ${id} bolgan oqituvchi topilmadi`);
    }

    return this.teachersService.remove(+id);
  }
}