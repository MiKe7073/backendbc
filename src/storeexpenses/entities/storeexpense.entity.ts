import { Attendance } from 'src/attendance/entities/attendance.entity';
import { Status } from 'src/status/entities/status.entity';
import {
  Column,
  Entity,
  JoinTable,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Employee {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  type: string;

  @Column()
  status: string;

  @Column()
  total: number;

  @Column()
  due_date: string;

}
