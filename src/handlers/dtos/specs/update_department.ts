import * as joi from 'joi';

export const update_department_schema = joi.object({
    id: joi.number().required(),   
    church_id: joi.number().required(),
    name: joi.string().lowercase().optional(),
    description: joi.string().optional(),
})


export interface UpdateDepartmentSpec {
    id: number;  
    church_id: number;
    name?: string;
    description?: string;
}