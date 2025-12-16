import { models } from '../../entities/index';
import query_db from '../../utils/abstractions/db_abstraction';
import { Bad_request_error, Custom_error } from '../../utils/errors';
import { DepartmentResponse, DepartmentSpec } from '../../handlers/dtos/specs/create_department';
import { FetchDepartmentsSpec } from '../../handlers/dtos/specs/fetch_departements';
import { FetchDataResponse } from '../../utils/responses/fetch_data_responses';


const fetch = async <T>(data: FetchDepartmentsSpec): Promise<FetchDataResponse> => {
    try {
        

        return {
            total_count: 0,
            size: 0,
            data: []
        }
    } catch (error:any) {
        throw new Custom_error(error.message, 400);
    }
}

export default fetch;