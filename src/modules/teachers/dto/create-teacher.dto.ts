import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateTeacherDto {
  @ApiProperty({ example: 'Ali'})
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @ApiProperty({ example: 'Xudoyberdiyev'})
  @IsString()
  @IsNotEmpty()
  lastName: string;

  @ApiProperty({ example: 'teacher@gmail.com' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ example: 'Secret123!' })
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @ApiProperty({ example: '+998901234567'})
  @IsString()
  @IsOptional()
  phone?: string | null;

  @ApiProperty({ example: 'Toshkent shahar'})
  @IsString()
  @IsOptional()
  address?: string;

  @ApiProperty({
    example: 'https://example.com/photo.jpg',
    required: false,
  })
  @IsString()
  @IsOptional()
  photo?: string;   
}