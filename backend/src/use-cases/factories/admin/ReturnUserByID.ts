import { UserByIDUseCase } from '../../admin/user-by-id-use-case';
import { IPrismaUserFact } from './../../../repositories/IPrismaUserRepos';

export function ReturnUserByID(_prismaUserFact: IPrismaUserFact) {
    const factRepos = _prismaUserFact.createRepository();
    const userByID = new UserByIDUseCase(factRepos);

    return userByID;
}
