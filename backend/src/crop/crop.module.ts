import { Module } from '@nestjs/common';
import { CropService } from './crop.service';
import { CropController } from './crop.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Crop, CropSchema } from './schemas/crop.schema';

@Module({
  imports:[MongooseModule.forFeature([{ name: Crop.name, schema: CropSchema }])],
  providers: [CropService],
  controllers: [CropController]
})
export class CropModule {}
