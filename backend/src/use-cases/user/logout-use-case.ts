import { CantPerformThisAction } from './../../errors/user/LogoutErrorHandle';
import { IPrismaUserRepos } from './../../repositories/IPrismaUserRepos';
import { User } from '../../lib/prisma/index'

interface logoutRequest { id: string; }

interface logoutResponse { user: User; }

export class LogoutUseCase {

    constructor(private _prismaUserRepository: IPrismaUserRepos) { }

    async logout({ id }: logoutRequest): Promise<logoutResponse> {
        const user = await this._prismaUserRepository.findById(id);

        if (!user) {
            throw new CantPerformThisAction();
        }

        return { user }
    }
}