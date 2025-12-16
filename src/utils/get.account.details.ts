import { ObjectLiteral } from "typeorm";
import { models } from "../entities/index";
import query_db from "./abstractions/db_abstraction";

const get_account_details = async (search_property: string, search_value: any, type?: string) => {
    
    if (type === "token") search_property = "id";
    const user: ObjectLiteral | null = await query_db(models.Account).find_one({
        [`${search_property}`]: search_value,
    });

    if (!user) throw new Error("User not Authenticated");
    return user;
};

export default get_account_details;