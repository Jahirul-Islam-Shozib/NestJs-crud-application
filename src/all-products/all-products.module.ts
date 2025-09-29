import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AllProductsSchema } from './schema/all-products.schema';
import { AllProductsService } from './all-products.service';
import { AllProductsController } from './all-products.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: 'AllProducts',
        schema: AllProductsSchema,
        collection: 'AllProducts',
      },
    ]),
  ],
  providers: [AllProductsService],
  controllers: [AllProductsController],
})
export class AllProductsModule {}
