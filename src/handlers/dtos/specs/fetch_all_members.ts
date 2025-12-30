import * as joi from 'joi';

export const fetch_all_members_schema = joi.object({
    id: joi.number(),
    first_name: joi.string(),
    last_name: joi.string(),
    date_of_joining: joi.date().iso(),
    phone_number: joi.string(),
    address: joi.string(),
    marital_status: joi.string().valid(['married', 'single', 'divorced']),
    email: joi.string().email(),
    age: joi.number().positive(),
    department: joi.number(),
    church_id: joi.number().required()
});

export interface FetchMembersSpec {
    church_id: number;
    first_name?: string;
    last_name?: string;
    hobby?: string;
    address?: string;
    marital_status?: string;
    age?: number;
    email?: string;
    department?: number;
    phone_number?: string;
}
