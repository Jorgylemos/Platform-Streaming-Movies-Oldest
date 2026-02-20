import { CantReturnUsers } from './../../errors/admin/AllUsers';
import { IPrismaUserRepos } from './../../repositories/IPrismaUserRepos';
import { User } from '../../lib/prisma/index'

interface UsersResponse { users: User; }

export class UsersUseCase {
    constructor(private _prismaUserRepository: IPrismaUserRepos) { }

    async getAllUsers(): Promise<UsersResponse> {
        const users = await this._prismaUserRepository.all()

        if (!users) {
            throw new CantReturnUsers();
        }

        return { users }
    }
}