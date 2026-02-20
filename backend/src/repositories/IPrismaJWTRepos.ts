import { Tokens } from '../lib/prisma/index'

export interface IPrismaJWTRepos {
    update: (userId: string, refreshToken: string) => Promise<Tokens | null>;
    find: (userId: string, token: string) => Promise<Tokens | null>;
    remove: (refreshToken: string) => Promise<Tokens | null>;
    store: (userId: string, refreshToken: string) => Promise<Tokens | null>;
}