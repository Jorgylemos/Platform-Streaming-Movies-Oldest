import { UserNotFound } from './../../errors/user/ProfileErrorHandle';
import { IPrismaUserRepos, userUpdate } from './../../repositories/IPrismaUserRepos';
import { User } from '../../lib/prisma/index'
import bcrypt from 'bcrypt'

interface UpdateUserRequest { email: string; }

interface UpdateUserResponse { user: User; }

export class AdminUpdateUserUseCase {
    constructor(private _userPrismaRepository: IPrismaUserRepos) { }

    async findUserToUpdate({ email }: UpdateUserRequest): Promise<UpdateUserResponse> {
        const user = await this._userPrismaRepository.findByEmail(email);

        if (!user) {
            throw new UserNotFound();
        }

        return { user };
    }

    async updateUser(target: string, data: userUpdate) {

        const hash_password = await bcrypt.hash(data.newPassword, 10)

        const updated = await this._userPrismaRepository.update(target, {
            newEmail: data.newEmail,
            newPassword: hash_password
        });

        return updated;
    }

}