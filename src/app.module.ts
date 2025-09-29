import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { AllProductsModule } from './all-products/all-products.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://jahirulislamshozib0_db_user:i5Kc4we2CrLTAYIO@cluster0.saoc7bo.mongodb.net/Angular_nestJsCRUDDB?retryWrites=true&w=majority&appName=Cluster0'),
    AllProductsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
