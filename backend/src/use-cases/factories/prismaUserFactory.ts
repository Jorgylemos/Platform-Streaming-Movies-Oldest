import { PrismaUserRepos } from '../../repositories/prisma/prisma-users-repository';
import { IPrismaUserFact, IPrismaUserRepos } from '../../repositories/IPrismaUserRepos';

export class PrismaUserFactory implements IPrismaUserFact {
    createRepository(): IPrismaUserRepos {
        return new PrismaUserRepos;
    }
}