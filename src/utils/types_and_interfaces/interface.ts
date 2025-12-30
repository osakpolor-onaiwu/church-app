import { Account } from "../../entities/accounts";
import { Request } from "express";


export interface CustomRequest extends Request {
    user: Account;
}

export interface DateFilter {
    created_at?: object;
}


export interface Options {
    skip?: number;
    take?: number;
    order?: object;
    relation?: object;
    relations?: Array<string>
}