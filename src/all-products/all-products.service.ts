import { Injectable } from '@nestjs/common';
import { AllProducts, AllProductsDocument } from './schema/all-products.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class AllProductsService {
  constructor(
    @InjectModel(AllProducts.name)
    private allProductModel: Model<AllProductsDocument>,
  ) {}
  async findAllProducts(): Promise<AllProducts[]> {
    return this.allProductModel.find().exec();
  }
  async createProduct(allProducts: AllProducts): Promise<AllProducts> {
    const newProducts = new this.allProductModel(allProducts);
    return await newProducts.save();
  }
  async findOneProduct(id: string) {
    return await this.allProductModel.findById(id).exec();
  }
  async updateOneProduct(id: string, allProducts: AllProducts) {
    return this.allProductModel.findByIdAndUpdate(id, allProducts, {
      new: true,
    });
  }
  async deleteProduct(id: string) {
    await this.allProductModel.findByIdAndDelete(id);
  }
}
