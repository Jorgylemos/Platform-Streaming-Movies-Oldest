import { UserNotFound } from '../../errors/user/ProfileErrorHandle';
import { IPrismaUserRepos } from "../../repositories/IPrismaUserRepos";
import { User } from '../../lib/prisma/index'

interface profileRequest { id: string }
interface profileResponse { user: User }

export class ProfileUseCase {
    constructor(private _prismaUserRepository: IPrismaUserRepos) { }

    async getUserProfile({ id }: profileRequest): Promise<profileResponse> {
        const user = await this._prismaUserRepository.findById(id)

        if (!user) {
            throw new UserNotFound();
        }

        return { user }
    }
}