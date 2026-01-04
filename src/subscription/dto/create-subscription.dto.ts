import { IsEmail, IsNotEmpty } from 'class-validator';

export class CreateSubscriptionDto {
    @IsNotEmpty()
    @IsEmail()
    email: string;
}
