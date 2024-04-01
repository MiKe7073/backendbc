// create-attendance.dto.ts
import { IsDateString, IsString } from 'class-validator';

export class CreateAttendanceDto {
  @IsString()
  employeeId: string;

  @IsString()
  date: string;

  @IsDateString()
  clockIn?: string;

  @IsDateString()
  clockOut?: string;

  @IsString()
  workedTime?: string;
}

export class CreateAttendanceDto {}
