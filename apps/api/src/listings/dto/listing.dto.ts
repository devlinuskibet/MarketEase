import { IsString, IsNotEmpty, IsNumber, IsOptional, IsBoolean, IsEnum, IsArray } from 'class-validator';
import { Condition, ListingStatus } from '@prisma/client';

export class CreateListingDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsNumber()
    priceKes: number;

    @IsBoolean()
    @IsOptional()
    negotiable?: boolean;

    @IsEnum(Condition)
    condition: Condition;

    @IsString()
    @IsNotEmpty()
    categoryId: string;

    @IsString()
    @IsOptional()
    subcategoryId?: string;

    @IsNumber()
    @IsOptional()
    stock?: number;

    @IsString()
    @IsOptional()
    location?: string;

    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    images?: string[];
}

export class UpdateListingDto {
    @IsString()
    @IsOptional()
    title?: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsNumber()
    @IsOptional()
    priceKes?: number;

    @IsBoolean()
    @IsOptional()
    negotiable?: boolean;

    @IsEnum(Condition)
    @IsOptional()
    condition?: Condition;

    @IsNumber()
    @IsOptional()
    stock?: number;

    @IsEnum(ListingStatus)
    @IsOptional()
    status?: ListingStatus;

    @IsString()
    @IsOptional()
    location?: string;

    @IsArray()
    @IsString({ each: true })
    @IsOptional()
    images?: string[];
}
