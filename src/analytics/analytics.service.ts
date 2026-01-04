import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateVisitDto } from './dto/create-visit.dto';
import { Visit, VisitDocument } from './visit.schema';
import * as crypto from 'crypto';

@Injectable()
export class AnalyticsService {
    constructor(@InjectModel(Visit.name) private visitModel: Model<VisitDocument>) { }

    async track(createVisitDto: CreateVisitDto, ip: string): Promise<Visit> {
        const hashedIp = crypto.createHash('sha256').update(ip).digest('hex');
        const visit = new this.visitModel({
            ...createVisitDto,
            ip: hashedIp,
        });
        return visit.save();
    }
}
