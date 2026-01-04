import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BlogController } from './blog.controller';
import { BlogService } from './blog.service';

import { Post as BlogPost, PostSchema } from './post.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: BlogPost.name, schema: PostSchema }]),
  ],
  controllers: [BlogController],
  providers: [BlogService]
})
export class BlogModule { }
