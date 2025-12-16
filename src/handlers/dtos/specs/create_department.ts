import * as joi from 'joi';

export const create_department_schema = joi.object({
    description: joi.string().required(),
    name: joi.string().required(),
    head_of_department: joi.object({
        first_name: joi.string().required(),
        last_name: joi.string().required(),
        email: joi.string().email().required(),
        phone_number: joi.string().required(),
        address: joi.string().required(),
        hobby: joi.string().optional(),
        date_of_birth: joi.date().required(),
        marital_status: joi.string().valid('single', 'married', 'divorced', 'widowed').required(),
        date_of_joining: joi.date().required(),
        age: joi.number().optional()
    }).required(),
    church_id: joi.number().required()
})


export interface DepartmentSpec {
    description: string;
    name: string;
    head_of_department: {
        first_name: string;
        last_name: string;
        email: string;
        phone_number: string;
        address: string;
        hobby?: string;
        date_of_birth: Date;
        marital_status: 'single' | 'married' | 'divorced' | 'widowed';
        date_of_joining: Date;
        age?: number;
    };
    church_id: number;
}

export interface DepartmentResponse {
    id: number;
    description: string;
    name: string;
    head_of_department: object;
    church_id: number;
    created_at: Date;
}