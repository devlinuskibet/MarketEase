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

    @Get()
    findAll(@Query('page') page: string, @Query('limit') limit: string) {
        return this.listingsService.findAll(+page || 1, +limit || 20);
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
