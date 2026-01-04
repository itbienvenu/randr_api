import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type VisitDocument = Visit & Document;

@Schema()
export class Visit {
    @Prop({ required: true })
    url: string;

    @Prop({ required: true })
    ip: string; // Encrypted/Hashed

    @Prop()
    userAgent: string;

    @Prop({ default: Date.now })
    timestamp: Date;
}

export const VisitSchema = SchemaFactory.createForClass(Visit);
