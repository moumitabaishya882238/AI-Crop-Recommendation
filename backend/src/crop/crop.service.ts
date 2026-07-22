import { Injectable } from '@nestjs/common';
import { CropDto } from './dto/Cropdto';
import { InjectModel } from '@nestjs/mongoose';
import { Crop, CropDocument } from './schemas/crop.schema';
import { Model } from 'mongoose';
import axios from 'axios';

@Injectable()
export class CropService {
  constructor(
    @InjectModel(Crop.name)
    private readonly cropModel: Model<CropDocument>,
  ) {}

  async cropRecommend(cropDto: CropDto) {
    let recommendationResult = '';

    try {
      const llmRes = await axios.post(
        'http://127.0.0.1:8000/ai/crop',
        cropDto,
      );

      recommendationResult = llmRes.data?.recommendation || '';

      const cropDetails = await this.cropModel.create({
        ...cropDto,
        recommendation: recommendationResult,
      });

      return {
        success: true,
        input: cropDetails,
        recommendation: llmRes.data,
      };
    } catch (error) {
      const cropDetails = await this.cropModel.create({
        ...cropDto,
        recommendation: 'AI service unavailable',
      });

      return {
        success: false,
        message: 'AI service is unavailable',
        input: cropDetails,
      };
    }
  }

  async getAllCrops() {
    return this.cropModel.find().sort({ createdAt: -1 }).exec();
  }
}