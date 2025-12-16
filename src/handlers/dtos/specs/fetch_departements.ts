import * as joi from 'joi';

export const fetch_departments_schema = joi.object({
    name: joi.string().lowercase().required(),   
    church_id: joi.number().required(),
    from: joi.date().iso().optional(),
    to: joi.date().iso().optional(),
    include_hod: joi.boolean().optional(),
    next_cursor: joi.number().optional(),
    previous_cursor: joi.number().optional(),
})



export interface FetchDepartmentsSpec {
    name?: string;  
    church_id: number;
    from?: Date;
    to?: Date;
    next_cursor?: number;
    previous_cursor?: number;
}