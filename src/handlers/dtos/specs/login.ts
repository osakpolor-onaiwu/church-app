import * as joi from 'joi';

export const login_schema = joi.object({
    email: joi.string().email().required(),
    password: joi.string().trim().required(),
    type: joi.string().valid('admin', 'hod', 'pastor').default('admin').optional()
})


export interface LoginSpec {
    email: string;
    password: string;
    type?: 'admin' | 'hod' | 'pastor';
}


export interface LoginResponse {
    token: string;
    user: object;
}