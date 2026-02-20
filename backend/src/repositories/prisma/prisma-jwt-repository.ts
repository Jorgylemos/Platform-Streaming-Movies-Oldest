import { IPrismaJWTRepos } from '../IPrismaJWTRepos'
import { Prisma, prisma, Tokens } from '../../lib/prisma/index'

export class PrismaJWTRepos implements IPrismaJWTRepos {

    async update(userId: string, refreshToken: string): Promise<Tokens | any> {
        const token = await prisma.tokens.updateMany({
            where: {
                userId
            },
            data: {
                token: refreshToken
            }
        })

        return token
    }

    async find(userId: string, refreshToken: string): Promise<Tokens | null> {
        const token = await prisma.tokens.findFirst({
            where: {
                userId,
                token: refreshToken
            }
        })

        return token || null;
    }

    async remove(refreshToken: string): Promise<Tokens | any> {
        const token = await prisma.tokens.deleteMany({
            where: {
                token: refreshToken
            }
        })

        return token;
    }

    async store(userId: string, refreshToken: string): Promise<Tokens | null> {
        const token = await prisma.tokens.create({
            data: {
                token: refreshToken,
                expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
                User: {
                    connect: {
                        id: userId
                    }
                }
            }
        })

        return token || null
    }
}

export class PrismaJWTFact {
    static jwtRepository(): IPrismaJWTRepos {
        return new PrismaJWTRepos();
    }
}