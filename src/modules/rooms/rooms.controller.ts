import { Controller, Get, Post, Body,  Param, Delete, UseGuards, Put } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { JwtAuthGuard } from 'src/core/guard/jwt.guard';
import { RolesGuard } from 'src/core/guard/role.guard';
import { Roles } from 'src/core/guard/roles.decorator';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { Role } from '@prisma/client';

@ApiTags('rooms')
@ApiBearerAuth()
@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'SUPERADMIN')
  @ApiOperation({ summary: `${Role.SUPERADMIN}/${Role.ADMIN}` })
  create(@Body() dto: CreateRoomDto) {
    return this.roomsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: `${Role.SUPERADMIN}/${Role.ADMIN}/${Role.TEACHER}` })
  findAll() {
    return this.roomsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: `${Role.SUPERADMIN}/${Role.ADMIN}/${Role.TEACHER}` })
  findOne(@Param('id') id: string) {
    return this.roomsService.findOne(+id);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiOperation({ summary: `${Role.SUPERADMIN}/${Role.ADMIN}` })
  @Roles('ADMIN', 'SUPERADMIN')
  update(@Param('id') id: string, @Body() dto: UpdateRoomDto) {
    return this.roomsService.update(+id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiOperation({ summary: `${Role.SUPERADMIN}/${Role.ADMIN}` })
  @Roles('ADMIN', 'SUPERADMIN')
  remove(@Param('id') id: string) {
    return this.roomsService.remove(+id);
  }
}