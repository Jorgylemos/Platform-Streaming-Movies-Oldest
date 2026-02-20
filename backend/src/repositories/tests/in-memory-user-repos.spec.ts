import { expect, test } from 'vitest'
import { InMemoryUsersRepository } from '../in-memory/in-memory-users-repository'

test('Check if in-memory repository works', () => {
    const repository = new InMemoryUsersRepository()

    const user = repository.create({
        name: "joao",
        email: "joao@email.com",
        password: "12345678"
    })

    expect(user).toEqual({
        id: "",
        name: "joao",
        email: "joao@email.com",
        password: "12345678",
        type: "user",
        site_admin: false,
        createdAt: expect.any(Date),
        updatedAt: expect.any(Date)
    })

    expect(repository.items).toContainEqual(user)
})