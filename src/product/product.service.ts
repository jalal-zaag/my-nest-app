import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
  private products = [
    {id: 1, name: "Mobile", price: 699},
    {id: 2, name: "Laptop", price: 999},
    {id: 3, name: "Tablet", price: 499},
    {id: 4, name: "Smartwatch", price: 199},
  ]

  getAllProducts() {
    return this.products;
  }

  getProductById(id: number) {
    return this?.products?.find(product => product?.id === id);
  }
}
