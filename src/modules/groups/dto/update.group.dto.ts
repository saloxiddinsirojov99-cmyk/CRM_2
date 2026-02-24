import { IsString, IsInt, IsDateString, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateGroupDto {
  @ApiProperty({ description: 'Group name', example: 'English A1' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ description: 'Group description', example: 'Beginner English Class' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: 'Course ID', example: 1 })
  @IsInt()
  @IsOptional()
  course_id?: number;

  @ApiProperty({ description: 'Teacher ID', example: 1 })
  @IsInt()
  @IsOptional()
  teacher_id?: number;

  @ApiProperty({ description: 'Room ID', example: 1 })
  @IsInt()
  @IsOptional()
  room_id?: number;

  @ApiProperty({ description: 'Start date (ISO string)', example: '2026-02-19' })
  @IsDateString()
  @IsOptional()
  start_date?: string;

  @ApiProperty({ 
    description: 'Week days as JSON array', 
    example: '["MONDAY", "WEDNESDAY", "FRIDAY"]'
  })
  @IsOptional()
  week_day?: any;

  @ApiProperty({ description: 'Start time', example: '09:00' })
  @IsString()
  @IsOptional()
  start_time?: string;

  @ApiProperty({ description: 'Maximum students', example: 30 })
  @IsInt()
  @IsOptional()
  max_student?: number;

  @ApiProperty({ 
    description: 'Group status', 
    enum: ['planned', 'active', 'completed'],
    example: 'active'
  })
  @IsEnum(['planned', 'active', 'completed'])
  @IsOptional()
  status?: string;
}
