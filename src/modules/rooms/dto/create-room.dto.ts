import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateRoomDto {
  @ApiProperty({
    example: '101-auditoriya',
    description: 'Xona nomi (unique bo‘lishi shart)',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;
}