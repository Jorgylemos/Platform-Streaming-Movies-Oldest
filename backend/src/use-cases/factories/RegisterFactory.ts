import { IPrismaUserFact } from '../../repositories/IPrismaUserRepos'
import { RegisterUseCase } from '../register-use-case'

export function RegisterFactory(_prismaUserFactory: IPrismaUserFact): RegisterUseCase {
    const factRepos = _prismaUserFactory.createRepository()
    const register = new RegisterUseCase(factRepos)

    return register;
}