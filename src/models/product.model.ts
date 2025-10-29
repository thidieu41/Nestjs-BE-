export class Product {
  id?: number;
  categoryId?: number;
  productName?: string;
  price?: number;

  constructor(id: number, name: string, categoryId: number, price: number) {
    if (this.id !== null) this.id = id;
    if (this.productName !== null) this.productName = name;
    if (this.categoryId !== null) this.categoryId = categoryId;
    if (this.price !== null) this.price = price;
  }
}
