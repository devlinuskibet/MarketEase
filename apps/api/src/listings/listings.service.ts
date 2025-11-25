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

    async findAll(
        page: number = 1,
        limit: number = 20,
        filters?: {
            search?: string;
            categoryId?: string;
            minPrice?: number;
            maxPrice?: number;
            condition?: string[];
            location?: string;
            sellerId?: string;
        }
    ) {
        const skip = (page - 1) * limit;
        const where: any = {
            // status: 'ACTIVE', // Removed default status filter to allow seeing all own listings if needed, or handle in controller
        };

        // If sellerId is provided, we might want to see all statuses (DRAFT, ACTIVE, SOLD, INACTIVE)
        // If not, we usually only want ACTIVE. 
        // Let's handle status in the controller or default to ACTIVE if not specified?
        // For now, let's keep it simple: if sellerId is present, don't enforce ACTIVE.
        if (!filters?.sellerId) {
            where.status = 'ACTIVE';
        }

        if (filters?.sellerId) {
            where.sellerId = filters.sellerId;
        }

        if (filters?.search) {
            where.OR = [
                { title: { contains: filters.search, mode: 'insensitive' } },
                { description: { contains: filters.search, mode: 'insensitive' } },
            ];
        }

        if (filters?.categoryId) {
            where.categoryId = filters.categoryId;
        }

        if (filters?.minPrice || filters?.maxPrice) {
            where.priceKes = {};
            if (filters.minPrice) where.priceKes.gte = filters.minPrice;
            if (filters.maxPrice) where.priceKes.lte = filters.maxPrice;
        }

        if (filters?.condition && filters.condition.length > 0) {
            where.condition = { in: filters.condition };
        }

        if (filters?.location) {
            where.location = { contains: filters.location, mode: 'insensitive' };
        }

        const [data, total] = await this.prisma.$transaction([
            this.prisma.listing.findMany({
                skip,
                take: limit,
                where,
                orderBy: { createdAt: 'desc' },
                include: {
                    seller: {
                        select: { id: true, name: true, profilePhotoUrl: true },
                    },
                },
            }),
            this.prisma.listing.count({ where }),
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
