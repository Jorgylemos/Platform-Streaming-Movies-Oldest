import { Request, Response } from "express";
import { ReturnUsersFactory } from "../../../use-cases/factories/admin/ReturnUsersFactory";
import { PrismaUserFactory } from "../../../use-cases/factories/prismaUserFactory";

export async function UsersController(req: Request, res: Response) {
    try {
        const userFactory = new PrismaUserFactory()
        const returnUsers = ReturnUsersFactory(userFactory);

        const { users } = await returnUsers.getAllUsers()

        res
            .status(200)
            .json(users)

    } catch (err: Error | any) {

        const status = err.status || 500

        res
            .status(status)
            .json({
                message: err.message,
            })
    }
}