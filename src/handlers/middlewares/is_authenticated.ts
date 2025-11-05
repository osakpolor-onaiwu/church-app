import { NextFunction, Request, Response } from "express";
import { Custom_request } from "../../utils/types_and_interfaces/interface";
import jwt, { JwtPayload } from "jsonwebtoken";
import { error_response } from "../../utils/responses/response_handler";
import { models } from "../../entities/index";
import query_db from "../../utils/abstractions/db_abstraction";
import { ObjectLiteral } from "typeorm";
import { getClientIp as get_client_ip } from "request-ip";
import { Bad_request_error } from "../../utils/errors";
import { hash_secret_key } from "../../utils/hash_sec_keys";

export const is_authenticated = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // const secret_key =
    //   req.headers.secret_key || req.body.secret_key || req.query.secret_key;
    // let has_user: ObjectLiteral | boolean = false;

    // if (secret_key) {
    //   const hash_key = hash_secret_key(secret_key);
    //   const fetch_key = await query_db(models.secret_key).find_one({
    //     key_name: "auth_keys",
    //     secret_key: hash_key,
    //   });

    //   if (!fetch_key) throw new Error("Invalid Credentials");

    //   const user: ObjectLiteral | null = await get_account_details(
    //     fetch_key.f4b_account_id,
    //     "seckey"
    //   );

    //   if (!user) throw new Error("User not Authenticated");
    //   has_user = user;
    // } else if (req?.session?.jwt! && !secret_key) {
    //   const validated_token = jwt.verify(
    //     req.session.jwt,
    //     process.env.JWT_SECRET || "dsdsdfd"
    //   ) as JwtPayload;

    //   if (!validated_token) throw new Error("User not Authorized");

    //   const user: ObjectLiteral | null = await get_account_details(
    //     validated_token.id,
    //     "token"
    //   );

    //   if (!user) throw new Error("User not Authenticated");
    //   has_user = user;
    // } else {
    //   throw new Bad_request_error("user not authenticated");
    // }

    // if (has_user?.f4b_account_id) {
    //   req.body.f4b_account_id = has_user.f4b_account_id;
    //   req.query.f4b_account_id = has_user.f4b_account_id as unknown as string;
    //   req.body.ip_address = get_client_ip(req);
    //   req.body.user_agent = req.headers["user-agent"];
    // }

    return next();
  } catch (error: any) {
    return error_response(error.message, res);
  }
};

const get_account_details = async (search_key: number, type?: string) => {
  let search_property = "f4b_account_id";
  if (type === "token") search_property = "id";
  const user: ObjectLiteral | null = await query_db(models.Account).find_one({
    [`${search_property}`]: search_key,
  });

  if (!user) throw new Error("User not Authenticated");
  return user;
};
