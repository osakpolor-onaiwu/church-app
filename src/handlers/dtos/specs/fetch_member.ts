import * as joi from 'joi';

export const fetch_member_schema = joi.object({
    church_id: joi.number().required(),
    id: joi.number().optional(),
    include_department: joi.boolean().optional(),
});

export interface FetchMemberSpec {
    church_id: number;
    id?: number;
    include_department?: boolean;
}
