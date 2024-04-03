import {
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CheckstockItem } from './checkstockitem.entity';

@Entity()
export class Checkstock {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  created: Date;

  @UpdateDateColumn()
  updated: Date;

  @OneToMany(
    () => CheckstockItem,
    (checkstockItems) => checkstockItems.checkstock,
  )
  checkstockItems: CheckstockItem[];
}
