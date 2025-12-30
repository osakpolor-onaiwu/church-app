import { Request, Response } from 'express';
import fetch from '../../services/departments/fetch';
import { error_response, success_response } from '../../utils/responses/response_handler';
import { FetchDataResponse } from '../../utils/responses/fetch_data_responses';
import { FetchDepartmentsSpec } from '../../handlers/dtos/specs/fetch_all_departements';

const fetch_departments_controller = async (req: Request, res: Response) => {
    const payload = req.query as unknown as FetchDepartmentsSpec;

    fetch<FetchDataResponse>(payload)
        .then((response_data: FetchDataResponse) => {
            return success_response('Department fetched successfully', response_data, res);
        })
        .catch((err: any) => {
            return error_response(err?.message, res, err?.code || 400);
        })
}

export default fetch_departments_controller;