import { IsNotEmpty, IsString, IsOptional } from 'class-validator';

export class CreateVisitDto {
    @IsNotEmpty()
    @IsString()
    url: string;

    @IsOptional()
    @IsString()
    userAgent?: string;
}
