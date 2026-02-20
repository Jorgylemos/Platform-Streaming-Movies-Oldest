import { InvalidCookie } from './../../../errors/middlewares/jwt/VerifyJWTErrorHandle';
import { NextFunction, Request, Response } from "express";
import { JWTVerifySchema } from '../../schemas/JWTSchema'
import { env } from '../../../env/index'
import * as jwt from 'jsonwebtoken'

export const VerifyJWT = (req: Request, res: Response, next: NextFunction): void => {
    try {
        const result = JWTVerifySchema.safeParse(req.cookies)

        if (!result.success) {
            res
                .status(401)
                .json({
                    error: new InvalidCookie(),
                })

            throw new InvalidCookie();
        }

        const { accessToken } = result.data

        const userData = jwt.verify(accessToken, env.JWT_SECRET, { complete: true });

        if (!userData) {
            throw new Error("Não há nenhum dado")
        }

        req.user = userData;

        next()

    } catch (err: Error | any) {
        res
            .status(400)
            .json({
                err: err.message,
                status: 400
            })
    }


}