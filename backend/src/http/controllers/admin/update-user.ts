import { updateUserSchema } from '../../schemas/AdminSchema';
import { AdminUpdateUserFactory } from './../../../use-cases/factories/admin/AdminUpdateUser';
import { PrismaUserFactory } from './../../../use-cases/factories/prismaUserFactory';
import { Request, Response } from "express";

export async function UpdateUserController(req: Request, res: Response) {

    try {
        const { email, newEmail, newPassword } = updateUserSchema.parse(req.body)

        const userFactory = new PrismaUserFactory()
        const adminUpdateUser = AdminUpdateUserFactory(userFactory);

        const { user } = await adminUpdateUser.findUserToUpdate({ email })

        await adminUpdateUser.updateUser(user.email, {
            newEmail,
            newPassword
        })

        res
            .status(200)
            .json({
                message: "Usuário atualizado!"
            })

    } catch (err: Error | any) {
        const status = err.status || 500

        res
            .status(status)
            .json({
                message: err.message
            })
    }
}