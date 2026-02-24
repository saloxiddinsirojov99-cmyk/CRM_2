import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    example: 'teacher@gmail.com',
    description: 'Email (teacher yoki user uchun)',
  })
  @IsEmail({}, { message: 'Notogri email formati' })
  @IsNotEmpty({ message: 'Email majburiy' })
  email: string;

  @ApiProperty({
    example: 'Secret123!',
    description: 'Parol (kamida 6 belgi)',
  })
  @IsString()
  @IsNotEmpty({ message: 'Parol majburiy' })
  @MinLength(6, { message: 'Parol kamida 6 ta belgidan iborat bolishi kerak' })
  password: string;
}