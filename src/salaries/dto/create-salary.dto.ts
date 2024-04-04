/* eslint-disable prettier/prettier */
import { IsNotEmpty } from 'class-validator';
import { Entity } from 'typeorm';
@Entity()
export class CreateSalaryDto {
  @IsNotEmpty()
  payment_date: Date;

  @IsNotEmpty()
  empId: number;

  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  type: string;

  @IsNotEmpty()
  period: string;

  @IsNotEmpty()
  pay: number;

  @IsNotEmpty()
  workHour: number;
}
