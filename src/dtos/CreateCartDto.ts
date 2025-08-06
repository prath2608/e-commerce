import { IsArray, IsNumber } from 'class-validator';

export class CreateCartDto {
  @IsArray()
  @IsNumber({}, { each: true })
  productIds: number[];
}
