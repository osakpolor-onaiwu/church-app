import { models } from '../../entities/index';
import query_db from '../../utils/abstractions/db_abstraction';
import { Custom_error } from '../../utils/errors';
import { db_config as data_source } from "../../configs/db_config";
import { logger } from '../../utils/abstractions/logger';
import { MembersResponse, MembersSpec } from '../../handlers/dtos/specs/create_members';

const create = async <T>(data: MembersSpec): Promise<MembersResponse | object> => {

    try {
        let response_data: any = {};
        await data_source.transaction(async (t) => {    
           
            // const existing_hod = await query_db(models.HeadOfDepartment).find_one({
            //     email: head_of_department.email,
            //     church: church_id
            // });

            // if (existing_hod) throw new Bad_request_error("This head of department already exist");
           
    

            // //create hod as member of department
            // await query_db(models.Members, t).save({
            //     first_name,
            //     last_name,
            //     date_of_birth,
            //     date_of_joining,
            //     email,
            //     church: church_id,
            //     department: created_department.id,
            //     address,
            //     age,
            //     hobby,
            //     phone_number,
            //     marital_status
            // });

            response_data = {
                
            };
        });
       
        return response_data;
    } catch (error: any) {
        logger.error([error.message, error.stack], `services/members/create -${data.department}-${data.church_id}`);
        throw new Custom_error(error.message, 400);
    }
}


export default create;