import { IPrismaUserRepos } from '../repositories/IPrismaUserRepos';
import { User } from '../lib/prisma/index'
import { UserAlreadyExists } from '../errors/RegisterErrorHandle'
import bcrypt from 'bcrypt'

interface registerRequest {
    name: string;
    email: string;
    password: string;
}
interface registerResponse { user: User; }

export class RegisterUseCase {

    constructor(private _prismaUserRepository: IPrismaUserRepos) { }

    async registerUser(data: registerRequest): Promise<registerResponse> {

        const userAlreadyExists = await this._prismaUserRepository.findByEmail(data.email)

        if (userAlreadyExists) {
            throw new UserAlreadyExists()
        }

        const password_hash = await bcrypt.hash(data.password, 10)

        const user = await this._prismaUserRepository.create({
            ...data,
            password: password_hash
        })

        return { user };
    }
}