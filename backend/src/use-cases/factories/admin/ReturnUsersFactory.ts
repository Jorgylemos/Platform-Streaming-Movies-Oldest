import { UsersUseCase } from '../../../use-cases/admin/users-use-case';
import { IPrismaUserFact } from './../../../repositories/IPrismaUserRepos';

export function ReturnUsersFactory(_prismaUserFact: IPrismaUserFact): UsersUseCase {
    const factRepos = _prismaUserFact.createRepository();
    const allUsers = new UsersUseCase(factRepos);
    return allUsers;
}