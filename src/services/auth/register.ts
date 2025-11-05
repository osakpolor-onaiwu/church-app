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
    let response_data: any = {};
    await data_source.transaction(async (t) => {
      const {
        first_name, last_name, church_name,
        address, branch_name, phone_number,
        email, password, confirm_password, meta } = data;

      const email_and_account_check: Account[] = await query_db(models.Account,t).raw_query(
        "SELECT church_name, branch_name, email FROM account WHERE (church_name = $1 and branch_name = $2) or email = $3",
        [church_name, branch_name, email]
      );

      if (email_and_account_check.length > 0) {
        for (const item of email_and_account_check) {
          if (item.email === email) {
            throw new Bad_request_error("Email already exists");
          }

          if (item.church_name === church_name && item.branch_name === branch_name) {
            throw new Bad_request_error("This church already has an account.");
          }
        }
      }


      const hashed_password = await hash(password, Number(process.env.SALTROUND) || 10);
    });

    return { ...response_data };
  } catch (error: any) {
    logger.error([error.message, error.stack], "Register_ERROR");
    throw new Custom_error(error?.message, 400);
  }
};

export default register;
