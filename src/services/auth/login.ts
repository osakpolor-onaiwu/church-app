import { models } from '../../entities/index';
import query_db from '../../utils/abstractions/db_abstraction';
import { Bad_request_error, Custom_error } from '../../utils/errors';
import { compare } from 'bcrypt';
import { generate_token } from '../../utils/generate_token';
import { Account } from '../../entities/accounts';
import { LoginResponse, LoginSpec } from '../../handlers/dtos/specs/login';
import { logger } from '../../utils/abstractions/logger';   

const login = async (data: LoginSpec): Promise<LoginResponse> => {
    try {
        const { email, type, password } = data;
        const user = await query_db(models.Account).find_one({
            email
        });

        if (!user) throw new Bad_request_error('user not found');
        const compare_password = await compare(password, user.password);
        if (!compare_password) throw new Bad_request_error('Invalid credentials');

        const token = await generate_token(user as Account);
        delete user.password;
        delete user.deleted_at;

        return {
            token,
            user
        }
    } catch (error: any) {
        logger.error([error.message, error.stack, new Date()], `services/auth/login -${data.email}`);
        throw new Custom_error(error.message, 400);
    }
}


export default login;