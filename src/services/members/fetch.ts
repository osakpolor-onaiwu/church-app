import { models } from '../../entities/index';
import query_db from '../../utils/abstractions/db_abstraction';
import { Bad_request_error, Custom_error } from '../../utils/errors';
import { FetchDepartmentsSpec } from '../../handlers/dtos/specs/fetch_all_departements';
import { FetchDataResponse } from '../../utils/responses/fetch_data_responses';
import { encode_cursor, decode_cursor } from "../../utils/format_cursor";
import { Between, LessThan, MoreThan, LessThanOrEqual, ILike, FindOperator } from "typeorm";
import { DateFilter } from '../../utils/types_and_interfaces/interface';
import { logger } from '../../utils/abstractions/logger';
import { Options } from '../../utils/types_and_interfaces/interface';

const fetch = async <T>(data: FetchDepartmentsSpec): Promise<FetchDataResponse> => {
    try {
        const {
             name, church_id, from, to, 
             include_hod, next_cursor: serialized_next_cursor, 
            prev_cursor: serialized_previous_cursor, limit, page, id } = data;

        const next_cursor = decode_cursor(serialized_next_cursor);
        const previous_cursor = decode_cursor(serialized_previous_cursor);
        let page_size = limit * 1;
        let options: Options = {
            take: page_size + 1,
            order: {},
            relations: ['church']
        };
        const date_filter: DateFilter = {};
        
        if (from) {
            date_filter.created_at = Between(from, to);
        }else{
            date_filter.created_at = LessThanOrEqual(to);
        }

        const attributes: Attributes = {
            name:1,
            church: 1,
            created_at: 1,
            description: 1,
            id: 1
        }


        if(include_hod){
            attributes.head_of_department = 1;
            options.relations?.push('head_of_department');
        } 

        const where_query: WhereQuery = {
            church: church_id,
            ...date_filter,
        }

        if (id) where_query.id = id;
        if (name) where_query.name = ILike(`%${name}%`);
    
        if (next_cursor) {
            where_query.id = LessThan(next_cursor);
            options.order = {
                id: "DESC",
            };
        } else if (previous_cursor) {
            where_query.id = MoreThan(previous_cursor);
            options.order = {
                id: "ASC",
            };
        } else {
            options.order = {
                id: "DESC",
            };
        }
      
        let fetched_departments = await query_db(models.Departments).find_many(where_query,attributes, options);
       
        if (fetched_departments.length && previous_cursor) {
            fetched_departments = fetched_departments.sort((x, y) => {
                if (x.id > y.id) return -1;
                if (x.id < y.id) return 1;
                return 0;
            });
        }

        let has_next = fetched_departments?.length > page_size;
        let has_prev =
            !!previous_cursor || (!!next_cursor && fetched_departments?.length > 0);

        if (has_prev && previous_cursor) {
            if (!has_next) {
                has_prev = false;
                has_next = true;
            } else {
                fetched_departments.shift();
            }
        } else if (has_next) {
            fetched_departments.pop();
        }

        const first_item = fetched_departments[0]?.id;
        const last_item = fetched_departments[fetched_departments.length - 1]?.id;

        const next_page_cursor = has_next ? encode_cursor(last_item) : null;
        const prev_page_cursor = has_prev ? encode_cursor(first_item) : null;

        const navigation_cursor = {
            next: next_page_cursor,
            previous: prev_page_cursor,
            page_size,
            has_more_items: !!has_next || !!has_prev || false,
        };

        return {
            cursor: navigation_cursor,
            size: fetched_departments.length,
            data: fetched_departments
        }
    } catch (error:any) {
        logger.error([(error as Error).message, (error as Error).stack], `services/departments/fetch-${data.id || data.name}`);
        throw new Custom_error(error.message, 400);
    }
}


interface Attributes{
    id: number;
    name:  number;
    church: number;
    created_at: number;
    description: number,
    head_of_department?: number
}

interface WhereQuery {
    id?: number | any,
    created_at?:  unknown,
    name?: FindOperator<string>,
    church: number
}


export default fetch;