import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateListingDto, UpdateListingDto } from './dto/listing.dto';

@Injectable()
export class ListingsService {
    constructor(private prisma: PrismaService) { }

    async create(userId: string, dto: CreateListingDto) {
        return this.prisma.listing.create({
            data: {
                ...dto,
                sellerId: userId,
            },
        });
    }

    async findAll(page: number = 1, limit: number = 20) {
        const skip = (page - 1) * limit;
        const [data, total] = await this.prisma.$transaction([
            this.prisma.listing.findMany({
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: {
                    seller: {
                        select: { id: true, name: true, profilePhotoUrl: true },
                    },
                },
            }),
            this.prisma.listing.count(),
        ]);

        return {
            data,
            meta: {
                total,
                page,
                lastPage: Math.ceil(total / limit),
            },
        };
    }

    async findOne(id: string) {
        const listing = await this.prisma.listing.findUnique({
            where: { id },
            include: {
                seller: {
                    select: { id: true, name: true, phone: true, profilePhotoUrl: true, locationCounty: true, locationTown: true },
                },
            },
        });

        if (!listing) {
            throw new NotFoundException('Listing not found');
        }

        return listing;
    }

    async update(userId: string, id: string, dto: UpdateListingDto) {
        const listing = await this.findOne(id);

        if (listing.sellerId !== userId) {
            // In a real app, admins should also be able to update/delete
            throw new ForbiddenException('You are not authorized to update this listing');
        }

        return this.prisma.listing.update({
            where: { id },
            data: dto,
        });
    }

    async remove(userId: string, id: string) {
        const listing = await this.findOne(id);

        if (listing.sellerId !== userId) {
            throw new ForbiddenException('You are not authorized to delete this listing');
        }

        return this.prisma.listing.delete({
            where: { id },
        });
    }
}
