import { ProductEntity } from '../entities/product.entity';

export class ProductModel {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  createdAt: string;
  updatedAt: string;

  static fromEntity(entity: ProductEntity) {
    const product = new ProductModel();
    product.id = entity.productId;
    product.name = entity.name;
    product.description = entity.description;
    product.category = entity.category;
    product.price = entity.price;
    product.createdAt = entity.createdAt.toISOString();
    product.updatedAt = entity.updatedAt.toISOString();
    return product;
  }
}
