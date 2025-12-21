import { models } from '../../entities/index';
import query_db from '../../utils/abstractions/db_abstraction';
import { Bad_request_error, Custom_error } from '../../utils/errors';
import { DepartmentResponse } from '../../handlers/dtos/specs/create_department';
import { FetchDepartmentSpec } from '../../handlers/dtos/specs/fetch_department';
import { logger } from '../../utils/abstractions/logger';


const fetch_department = async <T>(data: FetchDepartmentSpec): Promise<DepartmentResponse> => {
    try {
        const { church_id, name, id } = data;
        const query_params: any = { church: church_id };
        if (name) query_params.name = name;
        if (id) query_params.id = id;
       
        const existing_department = await query_db(models.Departments).find_one(query_params);

        if (!existing_department) throw new Bad_request_error("Department does not exist");

        return existing_department as DepartmentResponse;
    } catch (error) {
        logger.error([(error as Error).message, (error as Error).stack], `services/departments/fetch_one-${data.id || data.name}`);
        throw new Custom_error((error as Error).message, 400);
    }
};

export default fetch_department;  