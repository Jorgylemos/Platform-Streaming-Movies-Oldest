import { ReturnUserByID } from '../../../use-cases/factories/admin/ReturnUserByID';
import { PrismaUserFactory } from './../../../use-cases/factories/prismaUserFactory';
import { Request, Response } from "express";

export async function UserByIDController(req: Request, res: Response) {
    try {

        const id = req.params.id

        const userFactory = new PrismaUserFactory()
        const returnUsers = ReturnUserByID(userFactory);

        const { user } = await returnUsers.findUserByID({ id: id })

        res
            .status(200)
            .json(user)

    } catch (err: Error | any) {

        let status = err.status || 500

        res
            .status(status)
            .json({
                message: err.message
            })
    }


}