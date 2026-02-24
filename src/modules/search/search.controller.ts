import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { SearchService } from './search.service';
import { Role } from '@prisma/client';

@ApiTags('Search')
@ApiBearerAuth()
@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get('rooms/:id/students')
  @ApiOperation({ summary: `${Role.SUPERADMIN}/${Role.ADMIN}/${Role.TEACHER}` })
  async getStudentsByRoomId(@Param('id', ParseIntPipe) roomId: number) {
    return await this.searchService.getStudentsByRoomId(roomId);
  }
}