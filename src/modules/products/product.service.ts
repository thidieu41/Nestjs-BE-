import { Injectable } from '@nestjs/common';
import { ProductDTO } from 'src/dto/product.dto';
import { Product } from 'src/models/product.model';

@Injectable()
export class ProductService {
  private products: Product[] = [
    { id: 1, categoryId: 1, productName: 'Iphone 14 Pro Max', price: 30000000 },
    { id: 2, categoryId: 1, productName: 'Iphone 14', price: 25000000 },
  ];

  getProducts(): Product[] {
    return this.products;
  }

  createProduct(body: ProductDTO): Product {
    const newProduct = {
      id: this.products.length + 1,
      ...body,
    };
    this.products.push(newProduct);
    return newProduct;
  }

  detailProduct(id: number): Product {
    const product = this.products.find((item) => item.id === Number(id));
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  updateProduct(id: number, body: ProductDTO): Product {
    const productIndex = this.products.findIndex(
      (item) => item.id === Number(id),
    );
    if (productIndex === -1) {
      throw new Error('Product not found');
    }
    this.products[productIndex] = {
      ...this.products[productIndex],
      ...body,
    };
    return this.products[productIndex];
  }

  deleteProduct(id: number): Product {
    const product = this.products.find((item) => item.id === Number(id));
    if (!product) {
      throw new Error('Product not found');
    }
    this.products = this.products.filter((item) => item.id !== Number(id));
    return product;
  }
}
