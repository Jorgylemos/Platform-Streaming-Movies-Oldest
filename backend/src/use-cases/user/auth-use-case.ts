import { IPrismaUserRepos } from "../../repositories/IPrismaUserRepos";
import { User } from '../../lib/prisma/index'
import { InvalidEmailPwd, UserDontExists } from "../../errors/user/AuthErrorHandle";
import bcrypt from 'bcrypt'

interface authRequest {
    email: string;
    password: string;
}

interface authResponse { user: User; }

export class AuthUseCase {
    constructor(private _prismaUserRepository: IPrismaUserRepos) { }

    async authenticate(data: authRequest): Promise<authResponse> {
        const user = await this._prismaUserRepository.findByEmail(data.email);

        if (!user) {
            throw new UserDontExists();
        }

        const password_is_match = await bcrypt.compare(data.password, user.password)

        if (!password_is_match) {
            throw new InvalidEmailPwd();
        }

        return { user }
    }
}