import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { AllProductsService } from './all-products.service';
import { AllProducts } from './schema/all-products.schema';

@Controller('all-products')
export class AllProductsController {
  constructor(private allProductsService: AllProductsService) {}
  @Get()
  async findAllProducts() {
    return this.allProductsService.findAllProducts();
  }
  @Post()
  async createProduct(@Body() allProducts: AllProducts): Promise<any> {
    return this.allProductsService.createProduct(allProducts);
  }
  @Get(':id')
  async findOneProduct(@Param('id') id: string) {
    return this.allProductsService.findOneProduct(id);
  }
  @Put(':id')
  async updateOneProduct(
    @Param('id') id: string,
    @Body() allProducts: AllProducts,
  ): Promise<any> {
    return await this.allProductsService.updateOneProduct(id, allProducts);
  }
  @Delete(':id')
  async deleteProduct(@Param('id') id: string) {
    await this.allProductsService.deleteProduct(id);
  }
}
