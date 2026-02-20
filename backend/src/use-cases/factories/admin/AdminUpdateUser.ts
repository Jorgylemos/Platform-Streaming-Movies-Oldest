import { IPrismaUserFact } from './../../../repositories/IPrismaUserRepos';
import { AdminUpdateUserUseCase } from './../../admin/update-user-use-case';

export function AdminUpdateUserFactory(_prismaUserFact: IPrismaUserFact) {
    const factRepos = _prismaUserFact.createRepository();
    const adminUpdateUser = new AdminUpdateUserUseCase(factRepos);

    return adminUpdateUser;
}