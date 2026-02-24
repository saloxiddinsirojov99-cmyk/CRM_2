import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Put,
  Delete,
  UploadedFile,
  UseInterceptors,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ParseFilePipe, FileTypeValidator } from '@nestjs/common';
import {
  ApiTags,
  ApiConsumes,
  ApiBody,
  ApiOperation,
  ApiForbiddenResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import type { Express } from 'express';

import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Roles } from 'src/core/guard/roles.decorator';
import { RolesGuard } from 'src/core/guard/role.guard';

@ApiTags('students')
@ApiBearerAuth()
@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}
  @Post()
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('photo'))
  @ApiBody({
    required: true,
    schema: {
      type: 'object',
      properties: {
        first_name: { type: 'string', example: 'Jamshid' },
        last_name: { type: 'string', example: 'Karimov' },
        email: { type: 'string'},
        password: { type: 'string'},
        phone: { type: 'string' },
        birth_date: { type: 'string' },
        address: { type: 'string'},
        status: { type: 'string'},
        photo: {
          type: 'string',
          format: 'binary',
          description: 'Talaba rasmi (jpg, jpeg, png, ixtiyoriy)',
        },
      },
      required: ['first_name', 'last_name', 'email', 'password', 'phone', 'birth_date'],
    },
  })
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Superadmin/Admin' })
  @Roles('ADMIN', 'SUPERADMIN')
  async create(
    @Body() dto: CreateStudentDto,
    @UploadedFile(
      new ParseFilePipe({
        validators: [new FileTypeValidator({ fileType: /(jpg|jpeg|png)$/ })],
        fileIsRequired: false,
      }),
    )
    photo?: Express.Multer.File,
  ) {
    return this.studentsService.create(dto, photo);
  }

  @Get()
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Superadmin/Admin/Teacher' })
  @Roles('ADMIN', 'SUPERADMIN', 'TEACHER')
  findAll() {
    return this.studentsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Superadmin/Admin/Teacher' })
  @UseGuards(RolesGuard)
  @Roles('ADMIN', 'SUPERADMIN', 'TEACHER')
  @ApiOperation({summary: 'Superadmin/Admin'})
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.findOne(id);
  }

  @Put(':id')
  @UseInterceptors(FileInterceptor('photo'))
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Superadmin/Admin' })
  @ApiBody({
    required: true,
    schema: {
      type: 'object',
      properties: {
        first_name: { type: 'string'},
        last_name: { type: 'string'},
        email: { type: 'string' },
        phone: { type: 'string'},
        birth_date: { type: 'string', format: 'date-time'},
        address: { type: 'string'},
        status: { type: 'string', enum: ['active', 'inactive']},
        photo: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @UseGuards(RolesGuard)
  @ApiOperation({ summary: 'Superadmin/Admin' })
  @Roles('ADMIN', 'SUPERADMIN')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateStudentDto,
    @UploadedFile(
      new ParseFilePipe({
        validators: [new FileTypeValidator({ fileType: /(jpg|jpeg|png)$/ })],
        fileIsRequired: false,
      }),
    )
    photo?: Express.Multer.File,
  ) {
    return this.studentsService.update(id, dto, photo);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles('SUPERADMIN')
  @ApiOperation({ summary: 'Superadmin/Admin' })
  @ApiForbiddenResponse({ description: 'Ruxsat yoq' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.studentsService.remove(id);
  }
}