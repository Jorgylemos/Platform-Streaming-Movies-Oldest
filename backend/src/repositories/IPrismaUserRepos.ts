import { Prisma, User } from '../lib/prisma/index'

export type userUpdate = {
    newEmail: string;
    newPassword: string;
}

export interface IPrismaUserRepos {
    findById: (id: string) => Promise<User | null>;
    findByEmail: (email: string) => Promise<User | null>;
    update: (target: string, data: userUpdate) => Promise<User | any>;
    all: () => Promise<User | any>;
    create: (data: Prisma.UserCreateInput) => Promise<User>;
    disable: (id: string) => Promise<User | null>
}

export interface IPrismaUserFact {
    createRepository(): IPrismaUserRepos;
}