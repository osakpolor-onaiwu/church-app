import * as joi from 'joi';

export const fetch_department_schema = joi.object({
    name: joi.string().lowercase().required(),   
    church_id: joi.number().required(),
    id: joi.number().optional(),
    include_hod: joi.boolean().optional(),
})


export interface FetchDepartmentSpec {
    name?: string;  
    church_id: number;
    id?: number;
}