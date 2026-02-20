import { Request, Response } from "express"
import { PrismaUserFactory } from '../../../use-cases/factories/prismaUserFactory';
import { LogoutFactory } from '../../../use-cases/factories/user/LogoutFactory'
import { PrismaJWTFact } from '../../../repositories/prisma/prisma-jwt-repository'

interface LogoutProps {

}

export async function LogoutController(req: Request, res: Response) {
    try {
        const userData = req.user

        const useFactory = new PrismaUserFactory()
        const logoutFactory = LogoutFactory(useFactory)

        await logoutFactory.logout({ id: userData.payload.sub.id })

        const { refreshToken } = req.cookies

        await PrismaJWTFact.jwtRepository().remove(refreshToken)

        res.clearCookie('refreshToken', { httpOnly: true, sameSite: "lax", secure: true })
        res.clearCookie('accessToken', { httpOnly: true, sameSite: "lax", secure: true })

        res
            .status(200)
            .json({
                auth: false,
                user: null
            })

    } catch (err: Error | any) {

        const status = err.status || 500

        res
            .status(status)
            .json({
                message: err.message,
            })
    }
}