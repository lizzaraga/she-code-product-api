import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { ProductModel } from './models/product.model';
import { CreateProductReq } from './requests/create-product.req';
import { ProductsService } from './products.service';
import { UpdateProductReq } from './requests/update-product.req';
import { PatchProductReq } from './requests/patch-product.req';

@Controller('/v1/products')
export class ProductsController {
  public constructor(private readonly productService: ProductsService) {}

  @Get()
  async getProducts(): Promise<ProductModel[]> {
    return await this.productService.getAll();
  }

  @Get('/:id')
  async getProductById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ProductModel> {
    return this.productService.getById(id);
  }

  @Post()
  async createProduct(@Body() req: CreateProductReq): Promise<ProductModel> {
    return this.productService.create(req);
  }

  @Put('/:id')
  async updateProduct(
    @Param('id') id: string,
    @Body() req: UpdateProductReq,
  ): Promise<ProductModel> {
    return this.productService.update(id, req);
  }

  @Patch('/:id')
  async patchProduct(
    @Param('id') id: string,
    @Body() req: PatchProductReq,
  ): Promise<ProductModel> {
    return this.productService.patch(id, req);
  }

  @Delete(':id')
  @HttpCode(204)
  deleteProduct(@Param('id') id: string) {
    return this.productService.delete(id);
  }

  /**
   * 2xx, 4xx, 5xx
   * Todo:
   * - Update api
   * - Patch api
   * - delete Api
   */
}
