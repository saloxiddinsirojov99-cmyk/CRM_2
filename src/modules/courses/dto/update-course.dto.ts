import { PartialType } from '@nestjs/mapped-types';
import { CreateCourseDto } from './create-course.dto';
import { IsOptional, IsEnum, IsDecimal, IsNumber, Min } from 'class-validator';
import { Status, CourseLevel } from '@prisma/client';

export class UpdateCourseDto extends PartialType(CreateCourseDto) {

  @IsNumber()
  @Min(0)
  price: number;

  @IsOptional()
  @IsEnum(Status)
  status?: Status;

  @IsOptional()
  @IsEnum(CourseLevel)
  level?: CourseLevel;
}