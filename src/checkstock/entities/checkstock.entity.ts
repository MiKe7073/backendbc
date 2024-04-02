import {
  CreateDateColumn,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Checkstockitem } from './checkstockitem';

export class Checkstock {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  created: Date;

  @UpdateDateColumn()
  updated: Date;

  @OneToMany(
    () => Checkstockitem,
    (checkstockitems) => checkstockitems.checkstock,
  )
  checkstockitems: Checkstockitem[];
}
