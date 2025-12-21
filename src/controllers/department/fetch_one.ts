import { Request, Response } from 'express';
import fetch from '../../services/departments/fetch_one';
import { error_response, success_response } from '../../utils/responses/response_handler';
import { FetchDataResponse } from '../../utils/responses/fetch_data_responses';
import { FetchDepartmentSpec } from '../../handlers/dtos/specs/fetch_department';
import { DepartmentResponse } from '../../handlers/dtos/specs/create_department';

const fetch_department_controller = async (req: Request, res: Response) => {
    const payload ={ ...req.query, ...req.params} as unknown as FetchDepartmentSpec;
    
    fetch<FetchDataResponse>(payload)
        .then((response_data: DepartmentResponse) => {
            return success_response('Department fetched successfully', response_data, res);
        })
        .catch((err: any) => {
            return error_response(err?.message, res, err?.code || 400);
        })
}

export default fetch_department_controller;