import { IsString, IsInt, IsDateString, IsOptional, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateGroupDto {
  @ApiProperty({ description: 'Group name', example: 'English A1' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Group description', example: 'Beginner English Class' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'Course ID', example: 1 })
  @IsInt()
  course_id: number;

  @ApiProperty({ description: 'Teacher ID', example: 1 })
  @IsInt()
  teacher_id: number;

  @ApiProperty({ description: 'Room ID', example: 1 })
  @IsInt()
  room_id: number;

  @ApiProperty({ description: 'Start date (ISO string)', example: '2026-02-19' })
  @IsDateString()
  start_date: string;

  @ApiProperty({ 
    description: 'Week days as JSON array', 
    example: '["MONDAY", "WEDNESDAY", "FRIDAY"]',
    type: 'array'
  })
  week_day: any;

  @ApiProperty({ description: 'Start time', example: '09:00' })
  @IsString()
  start_time: string;

  @ApiProperty({ description: 'Maximum students', example: 30 })
  @IsInt()
  max_student: number;
}
