import { IPrismaUserFact } from "../../../repositories/IPrismaUserRepos";
import { AuthUseCase } from "../../user/auth-use-case";

export function AuthFactory(_prismaUserFactory: IPrismaUserFact): AuthUseCase {
    const factRepos = _prismaUserFactory.createRepository();
    const auth = new AuthUseCase(factRepos);

    return auth;
}