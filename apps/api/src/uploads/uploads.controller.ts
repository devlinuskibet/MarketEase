import { Controller, Post, UploadedFile, UploadedFiles, UseInterceptors, UseGuards } from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { UploadsService } from './uploads.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('uploads')
export class UploadsController {
    constructor(private readonly uploadsService: UploadsService) { }

    @UseGuards(JwtAuthGuard)
    @Post('single')
    @UseInterceptors(FileInterceptor('file'))
    async uploadSingle(@UploadedFile() file: Express.Multer.File) {
        const url = await this.uploadsService.uploadFile(file);
        return { url };
    }

    @UseGuards(JwtAuthGuard)
    @Post('multiple')
    @UseInterceptors(FilesInterceptor('files', 10))
    async uploadMultiple(@UploadedFiles() files: Express.Multer.File[]) {
        const urls = await this.uploadsService.uploadMultiple(files);
        return { urls };
    }
}
