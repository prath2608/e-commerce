import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Order } from '../Entitys/Order.entity';
import { Product } from '../Entitys/Product.entity';
import { CreateOrderDto } from '../dtos/CreateOrderDto';
import { UpdateOrderDto } from '../dtos/UpdateOrderDto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) {}

  async create(dto: CreateOrderDto) {
    const products = await this.productRepo.findBy({ id: In(dto.productIds) });
    const order = this.orderRepo.create({ products });
    return this.orderRepo.save(order);
  }

  findAll() {
    return this.orderRepo.find({ relations: ['products'] });
  }

  findOne(id: number) {
    return this.orderRepo.findOne({ where: { id }, relations: ['products'] });
  }

  async update(id: number, dto: UpdateOrderDto) {
    const order = await this.orderRepo.findOne({
      where: { id },
      relations: ['products'],
    });
    if (!order) throw new NotFoundException('Order not found');
    const products = await this.productRepo.findBy({ id: In(dto.productIds) });
    order.products = products;
    return this.orderRepo.save(order);
  }

  remove(id: number) {
    return this.orderRepo.delete(id);
  }
}
