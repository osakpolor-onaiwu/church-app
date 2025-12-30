import { models } from '../../entities/index';
import query_db from '../../utils/abstractions/db_abstraction';
import { Bad_request_error, Custom_error } from '../../utils/errors';
import { logger } from '../../utils/abstractions/logger';
import { DeleteMembersResponse, DeleteMembersSpec } from '../../handlers/dtos/specs/delete_member';
import { In } from 'typeorm';

const delete_members = async <T>(data: DeleteMembersSpec): Promise<DeleteMembersResponse> => {
    try {
        const { church_id, id, ids } = data;

        //handle id
        if(id) await handle_id(id, church_id);

        //handle ids
        if (ids) await handle_ids(ids, church_id);

        return {
            id: data.id
        };
    } catch (error:any) {
        logger.error([error.message, error.stack], `services/memberss/delet-${data.id}`);
        // propagate the error to the caller
        throw new Custom_error(error.message, 400);
    }
};


const handle_id = async (id: number, church_id: number)=>{
    const existing_members = await query_db(models.Members).find_one({ id });
    if (!existing_members) throw new Bad_request_error("members does not exist");

    await query_db(models.Members).soft_delete({ id, church: church_id });
    return id
}


const handle_ids = async (ids: Array<number>, church_id: number) => {
    const existing_members = await query_db(models.Members).find_many({ id: In([...ids]) });
    if (existing_members.length === 0) throw new Bad_request_error("members does not exist");

    await query_db(models.Members).soft_delete({ id: In([ids]), church: church_id });
    return ids
}
export default delete_members;  