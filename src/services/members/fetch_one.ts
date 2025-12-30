import { models } from '../../entities/index';
import query_db from '../../utils/abstractions/db_abstraction';
import { Bad_request_error, Custom_error } from '../../utils/errors';
import { logger } from '../../utils/abstractions/logger';
import { MembersResponse } from '../../handlers/dtos/specs/create_members';
import { FetchMemberSpec } from '../../handlers/dtos/specs/fetch_member';


const fetch_member = async <T>(data: FetchMemberSpec): Promise<MembersResponse> => {
    try {
        const { church_id, id } = data;
        const query_params: any = { church: church_id };
        if (id) query_params.id = id;
       
        const existing_member = await query_db(models.Members).find_one(query_params);

        if (!existing_member) throw new Bad_request_error("member does not exist");

        return existing_member as MembersResponse;
    } catch (error) {
        logger.error([(error as Error).message, (error as Error).stack], `services/members/fetch_one-${data.id || data.church_id}`);
        throw new Custom_error((error as Error).message, 400);
    }
};

export default fetch_member;  