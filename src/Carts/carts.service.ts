import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Cart } from '../Entitys/Cart.entity';
import { Product } from '../Entitys/Product.entity';
import { CreateCartDto } from '../dtos/CreateCartDto';
import { UpdateCartDto } from '../dtos/UpdateCartDto';

@Injectable()
export class CartsService {
  constructor(
    @InjectRepository(Cart)
    private readonly cartRepo: Repository<Cart>,
    @InjectRepository(Product)
    private readonly productRepo: Repository<Product>,
  ) {}

  async create(dto: CreateCartDto) {
    const productIds = Array.isArray(dto.productIds)
      ? dto.productIds
      : [dto.productIds];

    if (productIds.length === 0) {
      throw new BadRequestException('Product IDs array is empty.');
    }

    const products = await this.productRepo.findBy({ id: In(productIds) });

    if (products.length === 0) {
      throw new NotFoundException('No products found with given IDs.');
    }

    const cart = this.cartRepo.create({ products });
    return this.cartRepo.save(cart);
  }

  findAll() {
    return this.cartRepo.find({ relations: ['products'] });
  }

  findOne(id: number) {
    return this.cartRepo.findOne({ where: { id }, relations: ['products'] });
  }

  async update(id: number, dto: UpdateCartDto) {
    const cart = await this.cartRepo.findOne({
      where: { id },
      relations: ['products'],
    });

    if (!cart) {
      throw new NotFoundException('Cart not found');
    }

    const productIds = Array.isArray(dto.productIds)
      ? dto.productIds
      : [dto.productIds];

    if (productIds.length === 0) {
      throw new BadRequestException('Product IDs array is empty.');
    }

    const products = await this.productRepo.findBy({ id: In(productIds) });

    if (products.length === 0) {
      throw new NotFoundException('No products found with given IDs.');
    }

    cart.products = products;
    return this.cartRepo.save(cart);
  }

  remove(id: number) {
    return this.cartRepo.delete(id);
  }
}
