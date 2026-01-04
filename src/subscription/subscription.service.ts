import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { Subscription, SubscriptionDocument } from './subscription.schema';

@Injectable()
export class SubscriptionService {
    constructor(@InjectModel(Subscription.name) private subscriptionModel: Model<SubscriptionDocument>) { }

    async create(createSubscriptionDto: CreateSubscriptionDto): Promise<Subscription> {
        // Check if email already exists
        const existing = await this.subscriptionModel.findOne({ email: createSubscriptionDto.email });
        if (existing) {
            if (!existing.isActive) {
                existing.isActive = true;
                return existing.save();
            }
            return existing; // Already subscribed
        }
        const createdSubscription = new this.subscriptionModel(createSubscriptionDto);
        return createdSubscription.save();
    }
}
