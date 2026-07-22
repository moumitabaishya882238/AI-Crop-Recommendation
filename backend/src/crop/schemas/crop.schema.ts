import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CropDocument = HydratedDocument<Crop>;

@Schema({ timestamps: true })
export class Crop {
  @Prop()
  district!: string;

  @Prop()
  forecast!: string;

  @Prop()
  humidity!: number;

  @Prop()
  irrigation!: string;

  @Prop()
  month!: string;

  @Prop()
  nitrogen!: number;

  @Prop({ default: 0 })
  organicCarbon!: number;

  @Prop()
  phosphorus!: number;

  @Prop()
  potassium!: number;

  @Prop()
  rainfall!: number;

  @Prop()
  season!: string;

  @Prop()
  soilMoisture!: number;

  @Prop()
  soilPH!: number;

  @Prop()
  soilType!: string;

  @Prop()
  state!: string;

  @Prop({ default: 0 })
  sunlightHours!: number;

  @Prop()
  temperature!: number;

  @Prop({ default: '' })
  village!: string;

  @Prop()
  waterSource!: string;

  @Prop({ type: String })
  recommendation?: string;
}

export const CropSchema = SchemaFactory.createForClass(Crop);
