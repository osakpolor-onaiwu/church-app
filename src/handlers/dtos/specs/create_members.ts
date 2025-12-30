import * as joi from 'joi';

export const create_members_schema = joi.object({
    first_name: joi.string().required(),
    last_name: joi.string().required(),
    date_of_joining: joi.date().iso().default(new Date()),
    hobby: joi.string(),
    address: joi.string().required(),
    phone_number: joi.string().required(),
    marital_status: joi.string().valid(['married', 'single', 'divorced']),
    email: joi.string().email().required(),
    age: joi.number().positive().required(),
    department: joi.number().positive().required(),
    church_id: joi.number().required()
})


export interface MembersSpec {
    church_id: number;
    first_name: string;
    last_name: string;
    hobby?: string;
    address: string;
    marital_status: string;
    age: number;
    email: string;
    department: number;
    phone_number: string;
}

export interface MembersResponse {
    church_id: number;
    first_name: string;
    last_name: string;
    hobby?: string;
    address: string;
    marital_status: string;
    age: number;
    email: string;
    department: object;
    phone_number: string;
}