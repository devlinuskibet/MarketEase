import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { ListingsService } from './listings.service';
import { CreateListingDto, UpdateListingDto } from './dto/listing.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { User } from '../auth/decorators/user.decorator';

@Controller('listings')
export class ListingsController {
    constructor(private readonly listingsService: ListingsService) { }

    @UseGuards(JwtAuthGuard)
    @Post()
    create(@User() user: any, @Body() createListingDto: CreateListingDto) {
        return this.listingsService.create(user.userId, createListingDto);
    }

    @UseGuards(JwtAuthGuard)
    @Get('my')
    findMyListings(@User() user: any, @Query('page') page: string, @Query('limit') limit: string) {
        return this.listingsService.findAll(+page || 1, +limit || 20, {
            sellerId: user.userId,
        });
    }

    @Get()
    findAll(
        @Query('page') page: string,
        @Query('limit') limit: string,
        @Query('search') search: string,
        @Query('categoryId') categoryId: string,
        @Query('minPrice') minPrice: string,
        @Query('maxPrice') maxPrice: string,
        @Query('condition') condition: string,
        @Query('location') location: string,
    ) {
        return this.listingsService.findAll(+page || 1, +limit || 20, {
            search,
            categoryId,
            minPrice: minPrice ? +minPrice : undefined,
            maxPrice: maxPrice ? +maxPrice : undefined,
            condition: condition ? condition.split(',') : undefined,
            location,
        });
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.listingsService.findOne(id);
    }

    @UseGuards(JwtAuthGuard)
    @Patch(':id')
    update(@User() user: any, @Param('id') id: string, @Body() updateListingDto: UpdateListingDto) {
        return this.listingsService.update(user.userId, id, updateListingDto);
    }

    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    remove(@User() user: any, @Param('id') id: string) {
        return this.listingsService.remove(user.userId, id);
    }
}
