import * as joi from 'joi';

export const delete_department_schema = joi.object({
    id: joi.number().required(),   
    church_id: joi.number().required()
})


export interface DeleteDepartmentSpec {
    id?: number;  
    church_id: number;
}


export interface DeleteDepartmentResponse {
    id?: number;
}