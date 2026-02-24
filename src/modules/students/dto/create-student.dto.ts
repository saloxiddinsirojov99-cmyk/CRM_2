import { IsString, IsEmail, IsDateString, IsOptional, IsEnum } from 'class-validator';
import { StudentStatus } from '@prisma/client';

export class CreateStudentDto {
  @IsString()
  first_name: string;

  @IsString()
  last_name: string;

  @IsEmail()
  email: string;

  @IsString()
  password: string;

  @IsString()
  phone: string;

  @IsDateString()
  birth_date: string;

  @IsString()
  address: string;

  @IsEnum(StudentStatus)
  @IsOptional()
  status?: StudentStatus;
}