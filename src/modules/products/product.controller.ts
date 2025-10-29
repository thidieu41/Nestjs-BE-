import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  ValidationPipe,
} from '@nestjs/common';
import { ProductService } from './product.service';
import { ResponseData } from 'src/global/globalClass';
import { HttpStatusCode, HttpMessage } from 'src/global/globalEnum';
import { Product } from 'src/models/product.model';
import { ProductDTO } from 'src/dto/product.dto';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}
  @Get()
  getProducts(): ResponseData<Product[]> {
    try {
      return new ResponseData<Product[]>(
        this.productService.getProducts(),
        HttpStatusCode.SUCCESS,
        HttpMessage.SUCCESS,
      );
    } catch {
      return new ResponseData<Product[]>(
        [],
        HttpStatusCode.ERROR,
        HttpMessage.ERROR,
      );
    }
  }

  @Post()
  createProduct(
    @Body(new ValidationPipe()) productDTO: ProductDTO,
  ): ResponseData<Product> {
    try {
      return new ResponseData<Product>(
        this.productService.createProduct(productDTO),
        HttpStatusCode.SUCCESS,
        HttpMessage.SUCCESS,
      );
    } catch {
      return new ResponseData<Product>(
        {},
        HttpStatusCode.ERROR,
        HttpMessage.ERROR,
      );
    }
  }

  @Get('/:id')
  detailProduct(@Param('id') id: number): ResponseData<Product> {
    try {
      return new ResponseData<Product>(
        this.productService.detailProduct(id),
        HttpStatusCode.SUCCESS,
        HttpMessage.SUCCESS,
      );
    } catch {
      return new ResponseData<Product>(
        {},
        HttpStatusCode.ERROR,
        HttpMessage.ERROR,
      );
    }
  }

  @Put('/:id')
  updateProduct(
    @Param('id') id: number,
    @Body(new ValidationPipe()) productDTO: ProductDTO,
  ): ResponseData<Product> {
    try {
      return new ResponseData<Product>(
        this.productService.updateProduct(id, productDTO),
        HttpStatusCode.SUCCESS,
        HttpMessage.SUCCESS,
      );
    } catch {
      return new ResponseData<Product>(
        {},
        HttpStatusCode.ERROR,
        HttpMessage.ERROR,
      );
    }
  }

  @Delete('/:id')
  deleteProduct(@Param('id') id: number): ResponseData<Product> {
    try {
      return new ResponseData<Product>(
        this.productService.deleteProduct(id),
        HttpStatusCode.SUCCESS,
        HttpMessage.SUCCESS,
      );
    } catch {
      return new ResponseData<Product>(
        {},
        HttpStatusCode.ERROR,
        HttpMessage.ERROR,
      );
    }
  }
}
