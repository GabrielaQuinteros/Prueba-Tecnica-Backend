import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  ValidateNested,
} from 'class-validator';

class RecipientDto {
  @IsString()
  @IsNotEmpty()
  firstName!: string;

  @IsString()
  @IsNotEmpty()
  lastName!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @IsNotEmpty()
  phoneCountryCode!: string;

  @IsString()
  @IsNotEmpty()
  phoneNumber!: string;

  @IsString()
  @IsNotEmpty()
  address!: string;

  @IsString()
  @IsNotEmpty()
  department!: string;

  @IsString()
  @IsNotEmpty()
  municipality!: string;

  @IsOptional()
  @IsString()
  referencePoint?: string;

  @IsOptional()
  @IsString()
  instructions?: string;
}

class PackageDto {
  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  lengthCm!: number;

  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  heightCm!: number;

  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  widthCm!: number;

  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  weightLb!: number;

  @IsString()
  @IsNotEmpty()
  content!: string;
}

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  pickupAddress!: string;

  @IsDateString()
  scheduledDate!: string;

  @ValidateNested()
  @Type(() => RecipientDto)
  recipient!: RecipientDto;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => PackageDto)
  packages!: PackageDto[];
}