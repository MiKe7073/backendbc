import { Buystockorder } from 'src/buystock-orders/entities/buystock-order.entity';
import { Order } from 'src/orders/entities/order.entity';
import { Receipt } from 'src/receipts/entities/receipt.entity';
import { Role } from 'src/roles/entities/role.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  JoinTable,
  OneToMany,
} from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column({
    default: '',
  })
  name: string;

  @Column()
  gender: string;

  @Column({
    default: 'noimage.jpg',
  })
  image: string;

  @CreateDateColumn()
  created: Date;

  @UpdateDateColumn()
  updated: Date;

  @ManyToMany(() => Role, (role) => role.users, { cascade: true })
  @JoinTable()
  roles: Role[];

  @OneToMany(() => Order, (order) => order.user)
  orders: Order[];

  @OneToMany(() => Buystockorder, (buystockorders) => buystockorders.user)
  buystockorders: Buystockorder[];

  @OneToMany(() => Receipt, (receipt) => receipt.user)
  receipts: Receipt[];
}
