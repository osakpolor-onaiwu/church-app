import { models } from '../../entities/index';
import query_db from '../../utils/abstractions/db_abstraction';
import { Bad_request_error, Custom_error } from '../../utils/errors';
import { DepartmentResponse, DepartmentSpec } from '../../handlers/dtos/specs/create_department';
import { db_config as data_source } from "../../configs/db_config";
import { logger } from '../../utils/abstractions/logger';
import e from 'express';

const create = async <T>(data: DepartmentSpec): Promise<DepartmentResponse> => {

    try {
        let response_data: any = {};
        await data_source.transaction(async (t) => {    
            const { head_of_department, church_id, description, name } = data;
            const { first_name, last_name, date_of_birth, date_of_joining, hobby, address, age, email, phone_number, marital_status } = head_of_department;

            console.log(church_id)
            //create hod
            const existing_hod = await query_db(models.HeadOfDepartment).find_one({
                email: head_of_department.email,
                church: church_id
            });

            if (existing_hod) throw new Bad_request_error("This head of department already exist");
           
            const created_hod = await query_db(models.HeadOfDepartment, t).save({
                first_name,
                last_name,
                date_of_birth,
                date_of_joining,
                email,
                church: church_id,
                address,
                age,
                hobby,
                phone_number,
                marital_status
            });

            //create department
            const created_department = await query_db(models.Departments, t).save({
                description,
                name,
                head_of_department: created_hod?.id,
                church: church_id
            });

            //create hod as member of department
            await query_db(models.Members, t).save({
                first_name,
                last_name,
                date_of_birth,
                date_of_joining,
                email,
                church: church_id,
                department: created_department.id,
                address,
                age,
                hobby,
                phone_number,
                marital_status
            });

            response_data = {
                id: created_department.id,
                description,
                name,
                head_of_department: created_hod,
                church_id,
                created_at: created_department.created_at
            };
        });
       
        return response_data;
    } catch (error: any) {
        logger.error([error.message, error.stack], `services/departments/create -${data.name}-${data.church_id}`);
        throw new Custom_error(error.message, 400);
    }
}


export default create;