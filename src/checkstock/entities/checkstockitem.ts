import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Stock } from 'src/stocks/entities/stock.entity';
import { Checkstock } from './checkstock.entity';

@Entity()
export class Checkstockitem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  min: number;

  @Column()
  balance: number;

  @Column()
  unit: string;

  @Column()
  status: string;

  @ManyToOne(() => Checkstock, (checkstock) => checkstock.checkstockitems, {
    onDelete: 'CASCADE',
  })
  checkstock: Checkstock;

  @ManyToOne(() => Stock, (stock) => stock.checkstockItems)
  stock: Stock;
}
