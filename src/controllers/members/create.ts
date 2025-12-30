import { Request, Response } from 'express';
import create from '../../services/members/create';
import { error_response, success_response } from '../../utils/responses/response_handler';
import { MembersResponse } from '../../handlers/dtos/specs/create_members';

const create_members_controller = async (req: Request, res: Response) => {
    const payload = req.body;

    create<MembersResponse>(payload)
        .then((response_data: MembersResponse) => {
            return success_response('members created successfully', response_data, res);
        })
        .catch((err: any) => {
            return error_response(err?.message, res, err?.code || 400);
        })
}

export default create_members_controller;