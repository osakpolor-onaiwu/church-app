import * as joi from 'joi';

export const register_schema = joi.object({
    first_name: joi.string().lowercase().required(),
    last_name: joi.string().lowercase().required(),
    church_name: joi.string().lowercase().required(),
    address: joi.string().required(),
    branch_name: joi.string().lowercase().required(),
    phone_number: joi.string().required(),
    email: joi.string().email().required(),
    password: joi.string().min(8).pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/).required(),
    confirm_password: joi.string().valid(joi.ref('password')).required(),
    meta: joi.object().optional()
})


export interface RegisterSpec {
    first_name: string;
    last_name: string;
    church_name: string;
    address: string;
    branch_name: string;
    phone_number: string;
    email: string;
    password: string;
    confirm_password: string;
    meta?: object;
}