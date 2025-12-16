import { models } from '../../entities/index';
import query_db from '../../utils/abstractions/db_abstraction';
import { Bad_request_error, Custom_error } from '../../utils/errors';
import { DeleteDepartmentResponse, DeleteDepartmentSpec } from '../../handlers/dtos/specs/delete_department';
import { logger } from '../../utils/abstractions/logger';

const delete_department = async <T>(data: DeleteDepartmentSpec): Promise<DeleteDepartmentResponse> => {
    try {
        const { church_id, id } = data;
        const existing_department = await query_db(models.Departments).find_one({ id });

        if (!existing_department) throw new Bad_request_error("Department does not exist");

        const delete_department = await query_db(models.Departments).soft_delete({ id, church: church_id });
        console.log(delete_department);
        return {
            id: data.id
        };
    } catch (error:any) {
        logger.error([error.message, error.stack], `services/departments/delete-${data.id}`);
        // propagate the error to the caller
        throw new Custom_error(error.message, 400);
    }
};

export default delete_department;  