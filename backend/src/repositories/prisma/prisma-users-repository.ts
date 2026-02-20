import { IPrismaUserRepos, userUpdate } from '../IPrismaUserRepos';
import { prisma, Prisma, User } from '../../lib/prisma/index'

export class PrismaUserRepos implements IPrismaUserRepos {

    async findById(id: string): Promise<User | any> {
        const user = await prisma.user.findUnique({
            where: {
                id
            },
            select: {
                id: true,
                name: true,
                type: true,
                site_admin: true,
                createdAt: true,
                updatedAt: true,
                profile: true,
            }
        })

        return user;
    }

    async findByEmail(email: string): Promise<User | null> {
        const user = await prisma.user.findUnique({
            where: { email }
        })

        return user;
    }

    async update(target: string, data: userUpdate): Promise<User | any> {
        const updated = await prisma.user.update({
            where: {
                email: target
            },
            data: {
                email: data.newEmail,
                password: data.newPassword
            }
        })

        return updated;
    }

    async all(): Promise<User | any> {

        const users = await prisma.user.findMany({
            where: {
                type: "user",
                site_admin: false
            },
            select: {
                id: true,
                name: true,
                type: true,
                site_admin: true,
                createdAt: true,
                updatedAt: true,
                profile: true,
            }
        })

        return users;
    }

    async create(data: Prisma.UserCreateInput): Promise<User> {
        const user = await prisma.user.create({
            data
        })

        return user
    }

    async disable(id: string): Promise<User | null> {
        const user = await prisma.user.update({
            where: {
                id
            },
            data: {
                isActive: false
            }
        })

        return user;
    }
}