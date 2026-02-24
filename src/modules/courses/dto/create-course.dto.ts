import { IsString, IsOptional, IsNumber, IsEnum, Min } from 'class-validator';
import { Status, CourseLevel } from '@prisma/client';

export class CreateCourseDto {
  @IsString()
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsNumber()
  @Min(0)
  price: number;

  @IsNumber()
  @Min(1)
  duration_month: number;

  @IsNumber()
  @Min(1)
  duration_hours: number;

  @IsEnum(CourseLevel)
  level: CourseLevel;

  @IsEnum(Status)
  @IsOptional()
  status?: Status;
}