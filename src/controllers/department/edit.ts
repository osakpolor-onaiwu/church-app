import { Request, Response } from 'express';
import edit from '../../services/departments/edit';
import { error_response, success_response } from '../../utils/responses/response_handler';
import { DepartmentResponse } from '../../handlers/dtos/specs/create_department';

const edit_department_controller = async (req: Request, res: Response) => {
    const payload = req.body;
    payload.id = req.params.id;
    
    edit<DepartmentResponse>(payload)
        .then((response_data: object) => {
            return success_response('Department edited successfully', response_data, res);
        })
        .catch((err: any) => {
            return error_response(err?.message, res, err?.code || 400);
        })
}

export default edit_department_controller;