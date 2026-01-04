import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { BlogService } from './blog.service';
import { CreatePostDto } from './dto/create-post.dto';

@Controller('posts')
export class BlogController {
    constructor(private readonly blogService: BlogService) { }

    @Post()
    create(@Body() createPostDto: CreatePostDto) {
        return this.blogService.createOrUpdate(createPostDto);
    }

    @Get(':slug')
    findOne(@Param('slug') slug: string) {
        return this.blogService.findOne(slug);
    }
}
