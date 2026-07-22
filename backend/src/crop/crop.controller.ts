import { Body, Controller, Get, Post } from '@nestjs/common';
import { CropService } from './crop.service';
import { CropDto } from './dto/Cropdto';

@Controller('crop')
export class CropController {
  constructor(private readonly cropService: CropService) {}

  @Post()
  async cropinfoApi(@Body() cropDto: CropDto) {
    return this.cropService.cropRecommend(cropDto);
  }

  @Get()
  async getAllCrops() {
    const crops = await this.cropService.getAllCrops();
    return {
      success: true,
      data: crops,
    };
  }
}
