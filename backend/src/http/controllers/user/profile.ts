import { Request, Response } from "express";
import { PrismaUserFactory } from '../../../use-cases/factories/prismaUserFactory';
import { ProfileFactory } from '../../../use-cases/factories/user/ProfileFactory';

export async function ProfileController(req: Request, res: Response) {
    try {

        const userData = req.user

        const useFactory = new PrismaUserFactory()
        const profileFactory = ProfileFactory(useFactory)

        const { user } = await profileFactory.getUserProfile({ id: userData.payload.sub.id });

        res.json({
            auth: true,
            user
        })

    } catch (err: Error | any) {

        const status = err.status || 500

        res
            .status(status)
            .json({
                message: err.message || "Ocorreu um erro inesperado."
            })

    }
}