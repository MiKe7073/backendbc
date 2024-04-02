/* eslint-disable prettier/prettier */
import { IsNotEmpty, Length } from 'class-validator';
import { Entity } from 'typeorm';
@Entity()
export class CreateSalaryDto {
  @IsNotEmpty()
  date: string;

  @IsNotEmpty()
  empId: number;

  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  pay: number;

  @IsNotEmpty()
  workHour: number;
}
