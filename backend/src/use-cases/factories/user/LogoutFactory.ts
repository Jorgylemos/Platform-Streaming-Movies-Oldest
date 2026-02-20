import { IPrismaUserFact } from "../../../repositories/IPrismaUserRepos";
import { LogoutUseCase } from "../../user/logout-use-case";

export function LogoutFactory(_prismaUserFactory: IPrismaUserFact): LogoutUseCase {
    const factRepos = _prismaUserFactory.createRepository();
    const logout = new LogoutUseCase(factRepos);

    return logout;
}