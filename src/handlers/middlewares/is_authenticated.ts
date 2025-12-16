import { NextFunction, Request, Response } from "express";
import { Custom_request } from "../../utils/types_and_interfaces/interface";
import jwt, { JwtPayload } from "jsonwebtoken";
import { error_response } from "../../utils/responses/response_handler";
import { ObjectLiteral } from "typeorm";
import { getClientIp as get_client_ip } from "request-ip";
import { Bad_request_error } from "../../utils/errors";
import get_account_details from "../../utils/get.account.details";

export const is_authenticated = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (req?.session?.jwt!) {
      const validated_token = jwt.verify(
        req.session.jwt,
        process.env.JWT_SECRET || "dsdsdfd"
      ) as JwtPayload;

      if (!validated_token) throw new Error("User not Authorized");
      // console.log('validated token===', validated_token)

      const user: ObjectLiteral | null = await get_account_details(
        "id",
        validated_token.id,
        "token"
      );

      if (!user) {
        throw new Error("User not Authenticated");
      }

      req.body.church_id = user.id;
      req.query.church_id = user.id as unknown as string;
      req.body.ip_address = get_client_ip(req);
      req.body.user_agent = req.headers["user-agent"];

      return next();
    } else {
      throw new Bad_request_error("user not authenticated");
    }

  } catch (error: any) {
    return error_response(error.message, res);
  }
};
