import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductModel } from './models/product.model';
import { CreateProductReq } from './requests/create-product.req';
import { UpdateProductReq } from './requests/update-product.req';
import { PatchProductReq } from './requests/patch-product.req';
import { Repository } from 'typeorm';
import { ProductEntity } from './entities/product.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
  ) {}

  private products: ProductModel[] = [];

  async getById(productId: string): Promise<ProductModel> {
    const { product } = await this.getProduct(productId);
    return ProductModel.fromEntity(product);
  }

  async getAll(): Promise<ProductModel[]> {
    const entities = await this.productRepository.find();
    return entities.map((e) => ProductModel.fromEntity(e));
  }

  async create(req: CreateProductReq): Promise<ProductModel> {
    const product = new ProductEntity();
    product.name = req.name;
    product.description = req.description;
    product.category = req.category;
    product.price = req.price;

    await this.productRepository.save(product);
    return ProductModel.fromEntity(product);
  }

  update(productId: string, req: UpdateProductReq) {
    return this.updateProduct(productId, req);
  }

  patch(productId: string, req: PatchProductReq) {
    return this.patchProduct(productId, req);
  }

  async delete(productId: string) {
    const { product } = await this.getProduct(productId);
    await this.productRepository.remove(product);
  }

  private async getProduct(productId: string) {
    const product = await this.productRepository.findOne({
      where: { productId },
    });
    if (product == null) throw new NotFoundException('Product not found');

    return { product };
  }

  private async updateProduct(
    productId: string,
    req: UpdateProductReq,
  ): Promise<ProductModel> {
    const { product } = await this.getProduct(productId);
    const newProduct: ProductEntity = await this.productRepository.save({
      ...product,
      ...req,
    });
    return ProductModel.fromEntity(newProduct);
  }

  private async patchProduct(
    productId: string,
    req: PatchProductReq,
  ): Promise<ProductModel> {
    const { product } = await this.getProduct(productId);
    product.category = req.category ?? product.category;
    product.name = req.name ?? product.name;
    product.description = req.description ?? product.description;
    product.price = req.price ?? product.price;

    const updatedProduct = await this.productRepository.save(product);
    return ProductModel.fromEntity(updatedProduct);
  }
}
