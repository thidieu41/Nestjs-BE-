/* eslint-disable @typescript-eslint/no-unsafe-call */
import { MinLength, IsNotEmpty, IsNumber } from 'class-validator';

export class ProductDTO {
  @IsNotEmpty({ message: 'Category id is required' })
  categoryid: number;
  @MinLength(3, {
    message: 'Product name must be more than 3 characters',
  })
  productName: string;
  @IsNumber({}, { message: 'Price must be a number' })
  price: number;
}
