import { Request, Response } from 'express';
import fetch from '../../services/members/fetch_one';
import { error_response, success_response } from '../../utils/responses/response_handler';
import { FetchDataResponse } from '../../utils/responses/fetch_data_responses';
import { MembersResponse } from '../../handlers/dtos/specs/create_members';
import { FetchMemberSpec } from '../../handlers/dtos/specs/fetch_member';

const fetch_members_controller = async (req: Request, res: Response) => {
    const payload ={ ...req.query, ...req.params} as unknown as FetchMemberSpec;
    
    fetch<FetchDataResponse>(payload)
        .then((response_data: MembersResponse) => {
            return success_response('members fetched successfully', response_data, res);
        })
        .catch((err: any) => {
            return error_response(err?.message, res, err?.code || 400);
        })
}

export default fetch_members_controller;