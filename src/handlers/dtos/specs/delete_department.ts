import * as joi from 'joi';

export const delete_department_schema = joi.object({
    id: joi.number(),
    ids: joi.array().items(joi.number()).min(1),   
    church_id: joi.number().required()
}).oxor("id","ids");


export interface DeleteDepartmentSpec {
    ids?: Array<number>;
    id?: number;
    church_id: number;
}


export interface DeleteDepartmentResponse {
    id?: number;
}