import { models } from '../../entities/index';
import query_db from '../../utils/abstractions/db_abstraction';
import { Bad_request_error, Custom_error } from '../../utils/errors';
import { DeleteDepartmentResponse, DeleteDepartmentSpec } from '../../handlers/dtos/specs/delete_department';
import { logger } from '../../utils/abstractions/logger';
import { In } from 'typeorm';

const delete_department = async <T>(data: DeleteDepartmentSpec): Promise<DeleteDepartmentResponse> => {
    try {
        const { church_id, id, ids } = data;
        //handle id
        if (id) await handle_id(id, church_id);

        //handle ids
        if (ids) await handle_ids(ids, church_id);

        return {
            id: data.id
        };
    } catch (error:any) {
        logger.error([error.message, error.stack], `services/departments/delete-${data.id}`);
        // propagate the error to the caller
        throw new Custom_error(error.message, 400);
    }
};

const handle_id = async (id: number, church_id: number) => {
    const existing_department = await query_db(models.Departments).find_one({ id });
    if (!existing_department) throw new Bad_request_error("department does not exist");

    await query_db(models.Departments).soft_delete({ id, church: church_id });
    return id
}


const handle_ids = async (ids: Array<number>, church_id: number) => {
    const existing_department = await query_db(models.Departments).find_many({ id: In([...ids]) });
    if (existing_department.length === 0) throw new Bad_request_error("departments does not exist");

    await query_db(models.Departments).soft_delete({ id: In([ids]), church: church_id });
    return ids
}

export default delete_department;  