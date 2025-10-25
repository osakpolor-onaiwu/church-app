import e from 'express';
import * as joi from 'joi';

export const register_schema = joi.object({
    first_name: joi.string().required(),
    last_name: joi.string().required(),
    church_name: joi.string().required(),
    address: joi.string().required(),
    branch_name: joi.string().required(),
    phone_number: joi.number().required(),
    email: joi.string().email().required(),
    password: joi.string().min(6).required(),
    confirm_password: joi.string().valid(joi.ref('password')).required(),
    meta: joi.object().optional(),
})


export interface RegisterSpec {
    first_name: string;
    last_name: string;
    church_name: string;
    address: string;
    branch_name: string;
    phone_number: number;
    email: string;
    password: string;
    confirm_password: string;
    meta?: object;
}