import { Request, Response } from 'express';
import delete_department from '../../services/departments/delete';
import { error_response, success_response } from '../../utils/responses/response_handler';
import { DeleteDepartmentResponse, DeleteDepartmentSpec } from '../../handlers/dtos/specs/delete_department';

const delete_department_controller = async (req: Request, res: Response) => {
    const payload = {...req.params, ...req.query} as unknown as DeleteDepartmentSpec;

    delete_department<DeleteDepartmentResponse>(payload)
        .then((response_data: DeleteDepartmentResponse) => {
            return success_response('Department deleted successfully', response_data, res);
        })
        .catch((err: any) => {
            return error_response(err?.message, res, err?.code || 400);
        })
}

export default delete_department_controller;