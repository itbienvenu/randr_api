import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateContactDto } from './dto/create-contact.dto';
import { Contact, ContactDocument } from './contact.schema';

@Injectable()
export class ContactService {
    constructor(@InjectModel(Contact.name) private contactModel: Model<ContactDocument>) { }

    async create(createContactDto: CreateContactDto): Promise<Contact> {
        const createdContact = new this.contactModel(createContactDto);
        return createdContact.save();
    }
}
