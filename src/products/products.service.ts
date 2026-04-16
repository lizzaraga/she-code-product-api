import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductModel } from './models/product.model';
import { CreateProductReq } from './requests/create-product.req';
import { UpdateProductReq } from './requests/update-product.req';
import { PatchProductReq } from './requests/patch-product.req';

@Injectable()
export class ProductsService {
  private products: ProductModel[] = [];

  getById(productId: string): ProductModel {
    const { product } = this.getProduct(productId);

    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  getAll(): ProductModel[] {
    return this.products;
  }

  create(req: CreateProductReq): ProductModel {
    const product = new ProductModel();
    product.id = crypto.randomUUID();
    product.name = req.name;
    product.description = req.description;
    product.category = req.category;
    product.price = req.price;
    product.createdAt = new Date().toISOString();
    product.updatedAt = new Date().toISOString();
    this.products.push(product);
    return product;
  }

  update(productId: string, req: UpdateProductReq) {
    return this.updateProduct(productId, req);
  }

  patch(productId: string, req: PatchProductReq) {
    return this.patchProduct(productId, req);
  }

  delete(productId: string) {
    const { productIndex } = this.getProduct(productId);
    this.products.splice(productIndex, 1);
  }

  private getProduct(productId: string) {
    const productIndex = this.products.findIndex((p) => p.id === productId);
    if (productIndex === -1) throw new NotFoundException('Product not found');

    return { productIndex, product: this.products[productIndex] };
  }

  private updateProduct(
    productId: string,
    req: UpdateProductReq,
  ): ProductModel {
    const { productIndex, product } = this.getProduct(productId);
    const newProduct = Object.assign(product, req);
    newProduct.updatedAt = new Date().toISOString();
    this.products[productIndex] = newProduct;
    return newProduct;
  }

  private patchProduct(productId: string, req: PatchProductReq): ProductModel{
    const {product } = this.getProduct(productId);
    product.category = req.category ?? product.category;
    product.name = req.name ?? product.name;
    product.description = req.description ?? product.description;
    product.price = req.price ?? product.price;
    product.updatedAt = new Date().toISOString();
    return product;
  }
}

