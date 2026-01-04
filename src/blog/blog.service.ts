import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreatePostDto } from './dto/create-post.dto';
import { Post, PostDocument } from './post.schema';

@Injectable()
export class BlogService {
    constructor(@InjectModel(Post.name) private postModel: Model<PostDocument>) { }

    async createOrUpdate(createPostDto: CreatePostDto): Promise<Post> {
        const existing = await this.postModel.findOne({ slug: createPostDto.slug });
        if (existing) {
            existing.title = createPostDto.title;
            return existing.save();
        }
        const createdPost = new this.postModel(createPostDto);
        return createdPost.save();
    }

    async findOne(slug: string): Promise<Post> {
        const post = await this.postModel.findOne({ slug });
        if (!post) {
            // Auto-create if not exists? Or throw. 
            // For this use case, we might want to return null and let frontend handle or auto-create.
            // Let's return null to be safe, or throw specific.
            throw new NotFoundException(`Post with slug ${slug} not found`);
        }
        // Increment views
        post.views += 1;
        await post.save();
        return post;
    }
}
