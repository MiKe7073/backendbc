import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Checkstock } from './checkstock.entity';
import { Stock } from 'src/stocks/entities/stock.entity';

@Entity()
export class CheckstockItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  min: number;

  @Column()
  balance: number;

  @Column()
  unit: number;

  @Column()
  status: string;

  @CreateDateColumn()
  created: Date;

  @UpdateDateColumn()
  updated: Date;

  @ManyToOne(
    () => Checkstock,
    (checkstockorders) => checkstockorders.checkstockItems,
    {
      onDelete: 'CASCADE',
    },
  )
  checkstock: Checkstock;

  @ManyToOne(() => Stock, (stock) => stock.checkstockItems)
  stock: Stock;
}
