import { User, Tokens, Prisma, PrismaClient } from '@prisma/client'
import { env } from '../../env/index'

const prisma = new PrismaClient({
    log: env.NODE_ENV ? ['query'] : ['error']
})

export {
    prisma,
    User,
    Tokens,
    Prisma
}