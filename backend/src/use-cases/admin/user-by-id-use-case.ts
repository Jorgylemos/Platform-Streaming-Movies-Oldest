import { checkID } from '../../utils/CheckID';
import { IPrismaUserRepos } from '../../repositories/IPrismaUserRepos';
import { User } from '../../lib/prisma/index'
import { UserNotFound } from '../../errors/user/ProfileErrorHandle';

interface UserByIDRequest { id: string; }

interface UserByIDResponse { user: User }

export class UserByIDUseCase {

    constructor(private _prismaUserRepository: IPrismaUserRepos) { }

    async findUserByID({ id }: UserByIDRequest): Promise<UserByIDResponse> {

        const idChecked = await checkID(id)

        const user = await this._prismaUserRepository.findById(idChecked);

        if (!user) {
            throw new UserNotFound();
        }

        return { user };
    }
}