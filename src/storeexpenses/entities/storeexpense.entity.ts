import { Branch } from 'src/branch/entities/branch.entity';
import { Employee } from 'src/employees/entities/employee.entity';
import {
  Column,
  Entity,
  JoinTable,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class StoreExpenses {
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

  @ManyToOne(() => Branch, (branch) => branch.storeexpense)
  @JoinTable()
  branch: Branch[];

  @ManyToOne(() => Employee, (employee) => employee.storeexpense)
  @JoinTable()
  employee: Employee[];
}
