import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AllProductsDocument = AllProducts & Document;

@Schema({ collection: 'AllProducts' })
export class AllProducts {
  @Prop()
  name: string;
  @Prop()
  brand: string;
  @Prop()
  discountedPrice: number;
  @Prop()
  originalPrice: number;
  @Prop()
  weight: string;
  @Prop()
  imageUrl: string;
}

export const AllProductsSchema = SchemaFactory.createForClass(AllProducts);