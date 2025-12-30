import { Request, Response } from 'express';
import edit from '../../services/members/edit';
import { error_response, success_response } from '../../utils/responses/response_handler';
import { MembersResponse } from '../../handlers/dtos/specs/create_members';

const edit_members_controller = async (req: Request, res: Response) => {
    const payload = req.body;
    payload.id = req.params.id;
    
    edit<MembersResponse>(payload)
        .then((response_data: object) => {
            return success_response('members edited successfully', response_data, res);
        })
        .catch((err: any) => {
            return error_response(err?.message, res, err?.code || 400);
        })
}

export default edit_members_controller;