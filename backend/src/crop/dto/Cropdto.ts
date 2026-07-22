import {IsNumber, IsString} from "class-validator"

export class CropDto{
    @IsString()
    district!:string

    @IsString()
    forecast!:string

    @IsNumber()
    humidity!:number

    @IsString()
    irrigation!:string

    @IsString()
    month!:string

     @IsNumber()
    nitrogen!:number

     @IsNumber()
    organicCarbon!:number

     @IsNumber()
    phosphorus!:number

     @IsNumber()
    potassium!:number

     @IsNumber()
    rainfall!:number

    @IsString()
    season!:string

    @IsNumber()
    soilMoisture!:number
    
    @IsNumber()
    soilPH!:number

    @IsString()
    soilType!:string

    @IsString()
    state!:string


    @IsNumber()
    sunlightHours!:number

    @IsNumber()
    temperature!:number

    @IsString()
    village!:string

    @IsString()
    waterSource!:string





}