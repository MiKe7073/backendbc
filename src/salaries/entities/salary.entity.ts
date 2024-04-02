/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Employee } from 'src/employees/entities/employee.entity';
import {
  Column,
  CreateDateColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
export class Salary {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  empId: number;
  // empId: employee.id;

  @Column()
  name: string;
  // name: employee.name;

  @Column()
  pay: number;

  @Column()
  date: string;

  @Column()
  workHour: number;

  // @Column()
  // @ManyToOne(() => Employee, (employee) => employee.salaries)
  // employee: Employee

  // @Column()
  // @OneToMany(() => Salary, (salary) => salary.employee)
  // salaries: Salary[]

  @CreateDateColumn()
  created: Date;
}
