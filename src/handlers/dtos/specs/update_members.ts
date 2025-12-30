import * as joi from 'joi';

export const update_members_schema = joi.object({
    id: joi.number().required(),
    first_name: joi.string(),
    last_name: joi.string(),
    date_of_joining: joi.date().iso(),
    hobby: joi.string(),
    address: joi.string(),
    phone_number: joi.string(),
    marital_status: joi.string().valid(['married', 'single', 'divorced']),
    email: joi.string().email(),
    age: joi.number().positive(),
    department: joi.number().positive(),
    church_id: joi.number().required()
});

export interface UpdateMemberSpec {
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
