import { models } from '../../entities/index';
import query_db from '../../utils/abstractions/db_abstraction';
import { Bad_request_error, Custom_error } from '../../utils/errors';
import { logger } from '../../utils/abstractions/logger';
import { UpdateDepartmentSpec } from '../../handlers/dtos/specs/update_department';


const edit_department = async <T>(data: UpdateDepartmentSpec): Promise<object> => {
    try {
        const { church_id, description, name, id } = data;
        const existing_department = await query_db(models.Departments).find_one({id});

        if(!existing_department) throw new Bad_request_error("Department does not exist");

        const updated_department = await query_db(models.Departments).update({id},{
            id,
            description,
            name,
            church: church_id
        });

        return  updated_department;
    } catch (error:any) {
        logger.error([error.message, error.stack], `services/departments/edit-${data.id}`);
        // propagate the error to the caller
        throw new Custom_error(error.message, 400);
    }
};

export default edit_department;  