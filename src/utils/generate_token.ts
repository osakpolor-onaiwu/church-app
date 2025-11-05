import { sign as sign_token } from "jsonwebtoken";
import { Account } from "../entities/accounts";

export const generate_token = async (data: Account) => {
  try {
    const payload = {
      id: data.id,
      church_name: data.church_name,
      branch_name: data.branch_name,
      role: data.role,
    };
    const token = sign_token(payload, process.env.JWT_SECRET || "dsdsdfd", {
      expiresIn: Number(process.env.JWT_EXPIRY) || Number(60 * 60),
    });

    return token;
  } catch (error: any) {
    throw error;
  }
};
