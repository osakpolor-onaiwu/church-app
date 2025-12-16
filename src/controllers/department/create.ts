import { Request, Response } from 'express';
import create from '../../services/departments/create';
import { error_response, success_response } from '../../utils/responses/response_handler';
import { DepartmentResponse } from '../../handlers/dtos/specs/create_department';

const create_department_controller = async (req: Request, res: Response) => {
    const payload = req.body;

    create<DepartmentResponse>(payload)
        .then((response_data: DepartmentResponse) => {
            return success_response('Department created successfully', response_data, res);
        })
        .catch((err: any) => {
            return error_response(err?.message, res, err?.code || 400);
        })
}

export default create_department_controller;