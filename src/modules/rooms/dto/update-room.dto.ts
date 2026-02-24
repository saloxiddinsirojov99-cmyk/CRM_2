import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateRoomDto {
  @ApiPropertyOptional({
    example: '102-yangilangan',
    description: 'Yangi xona nomi (unique bolishi shart)',
  })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  name?: string;
}