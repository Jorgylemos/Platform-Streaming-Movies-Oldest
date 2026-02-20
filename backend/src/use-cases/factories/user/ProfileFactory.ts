import { ProfileUseCase } from './../../user/profile-use-case-';
import { IPrismaUserFact } from "../../../repositories/IPrismaUserRepos";

export function ProfileFactory(_prismaUserFactory: IPrismaUserFact): ProfileUseCase {
    const factRepos = _prismaUserFactory.createRepository();
    const profile = new ProfileUseCase(factRepos);

    return profile;
}