import { Column, Entity, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Category } from "./Categories.entity";
import { Cart } from "./Cart.entity";
import { Order } from "./Order.entity";

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('decimal')
  price: number;

  @ManyToOne(() => Category, (category) => category.products)
  category: Category;

  @ManyToMany(() => Cart, (cart) => cart.products)
  carts: Cart[];

  @ManyToMany(() => Order, (order) => order.products)
  orders: Order[];
}
