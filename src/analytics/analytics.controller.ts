import { Controller, Post, Body, Ip, Req } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { CreateVisitDto } from './dto/create-visit.dto';
import type { Request } from 'express';

@Controller('analytics')
export class AnalyticsController {
    constructor(private readonly analyticsService: AnalyticsService) { }

    @Post('track')
    track(@Body() createVisitDto: CreateVisitDto, @Ip() ip: string, @Req() request: Request) {
        // Fallback for IP extraction if behind proxy
        const forwardedIps = request.headers['x-forwarded-for'];
        const realIp = forwardedIps ? (forwardedIps as string).split(',')[0] : ip;
        return this.analyticsService.track(createVisitDto, realIp);
    }
}
