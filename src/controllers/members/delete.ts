import { Request, Response } from 'express';
import delete_members from '../../services/members/delete';
import { error_response, success_response } from '../../utils/responses/response_handler';
import { DeleteMembersResponse, DeleteMembersSpec } from '../../handlers/dtos/specs/delete_members';

const delete_members_controller = async (req: Request, res: Response) => {
    const payload = {...req.params, ...req.query} as unknown as DeleteMembersSpec;

    delete_members<DeleteMembersResponse>(payload)
        .then((response_data: DeleteMembersResponse) => {
            return success_response('members deleted successfully', response_data, res);
        })
        .catch((err: any) => {
            return error_response(err?.message, res, err?.code || 400);
        })
}

export default delete_members_controller;