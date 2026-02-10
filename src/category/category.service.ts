import { Injectable } from '@nestjs/common';

@Injectable()
export class CategoryService {
  private category = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Books' },
    { id: 3, name: 'Clothing' },
  ]

  getAllCategories() {
    return this.category;
  }

  getCategoryById(id: number) {
    return this.category?.find(category => category.id === id);
  }
}
