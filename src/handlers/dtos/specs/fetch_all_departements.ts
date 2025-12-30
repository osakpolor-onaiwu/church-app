import * as joi from 'joi';

export const fetch_all_departments_schema = joi.object({
    name: joi.string().lowercase(),
    church_id: joi.number().required(),
    from: joi.date().iso().optional(),
    to: joi.date().iso().optional().default(new Date()),
    include_hod: joi.boolean().optional(),
    page: joi.number().positive(),
    limit: joi.number().positive().default(Number(process.env.PAGESIZE) || 10),
    next_cursor: joi.string().base64(),
    prev_cursor: joi.string().base64(),
    id: joi.number().positive()
}).oxor("next_cursor", "prev_cursor");



export interface FetchDepartmentsSpec {
    name?: string;
    church_id: number;
    from?: Date;
    page?: number;
    limit: number;
    id?: number | any;
    to?: Date;
    include_hod?: boolean;
    next_cursor?: number;
    prev_cursor?: number;
}