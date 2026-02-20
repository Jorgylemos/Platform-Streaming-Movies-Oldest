import { Request, Response } from "express";
import { authSchema } from '../../schemas/UserSchema';
import { PrismaUserFactory } from '../../../use-cases/factories/prismaUserFactory';
import { AuthFactory } from '../../../use-cases/factories/user/AuthFactory';
import * as jwt from 'jsonwebtoken';
import { env } from "../../../env/index";
import { PrismaJWTFact } from "../../../repositories/prisma/prisma-jwt-repository";

export async function AuthenticateController(req: Request, res: Response) {
    try {
        const { email, password } = authSchema.parse(req.body);

        const useFactory = new PrismaUserFactory()
        const authFactory = AuthFactory(useFactory);

        const { user } = await authFactory.authenticate({
            email,
            password
        })

        const accessToken = jwt.sign({
            sub: {
                ...user,
                password: undefined
            }
        }, env.JWT_SECRET, {
            expiresIn: 1000 * 60 * 60
        })

        const refreshToken = jwt.sign({
            sub: {
                ...user,
                password: undefined
            }
        }, env.JWT_SECRET, {
            expiresIn: 1000 * 60 * 60 * 24 * 7
        })

        await PrismaJWTFact.jwtRepository().store(user.id, refreshToken);

        console.log(refreshToken)

        res
            .cookie('refreshToken', refreshToken, {
                maxAge: 1000 * 60 * 60 * 24 * 7,
                httpOnly: true,
                sameSite: 'strict',
                secure: true
            })

        res
            .cookie('accessToken', accessToken, {
                maxAge: 1000 * 60 * 60,
                httpOnly: true,
                sameSite: 'strict',
                secure: true
            })

        res
            .status(200)
            .json({
                auth: true,
                message: "Autenticado",
                ...user,
                password: undefined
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