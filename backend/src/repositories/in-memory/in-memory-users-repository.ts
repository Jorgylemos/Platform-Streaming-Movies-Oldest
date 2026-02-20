import { Prisma, User } from '../../lib/prisma/index'

export class InMemoryUsersRepository {
    public items: User[] = []

    create(data: Prisma.UserCreateInput) {
        const user: User = {
            id: "",
            name: data.name,
            email: data.email,
            password: data.password,
            type: data.type ?? "user",
            site_admin: data.site_admin ?? false,
            createdAt: new Date(),
            updatedAt: new Date()
        }

        this.items.push(user)

        return user;
    }
}