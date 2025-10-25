import { models } from "../../entities/index";
import query_db from "../../utils/abstractions/db_abstraction";
import { Bad_request_error, Custom_error } from "../../utils/errors";
import { hash } from "bcrypt";
import { Account } from "../../entities/accounts";
import {db_config as data_source} from "../../configs/db_config";

import { logger } from "../../utils/abstractions/logger";
import { RegisterSpec } from "../../utils/validations/specs/register";

const register = async (data: RegisterSpec, opts={}): Promise<object> => {
  try {
    await data_source.transaction(async (t) => {
      const {
        first_name, last_name, church_name,
        address, branch_name, phone_number,
        email, password, confirm_password, meta } = data;


      const email_exists = await query_db(models.Account, t).find_one(
        { email }, { email: 1 }
      );
    });


    return { message: "Registration successful" };
  } catch (error: any) {
    logger.error([error.message, error.stack], "Register_ERROR");
    throw new Custom_error(error?.message, 400);
  }
};

export default register;
