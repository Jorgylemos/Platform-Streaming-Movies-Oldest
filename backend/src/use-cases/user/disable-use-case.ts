import { IPrismaUserRepos } from "../../repositories/IPrismaUserRepos";
import { User } from '../../lib/prisma/index'
import { CantPerformThisAction } from "../../errors/user/LogoutErrorHandle";
import { UserAlreadyDisable } from "../../errors/user/ProfileErrorHandle";

interface profileRequest { id: string }
interface profileResponse { user: User }

export class DisableUseCase {
    constructor(private _prismaUserRepository: IPrismaUserRepos) { }

    async disable({ id }: profileRequest): Promise<profileResponse> {
        const user = await this._prismaUserRepository.findById(id);

        if (!user) {
            throw new CantPerformThisAction();
        }

        if (user.isActive == false) {
            throw new UserAlreadyDisable();
        }

        await this._prismaUserRepository.disable(user.id);

        user.isActive = false;

        return { user }
    }
}