import { NoTokenFound, NoUserData, UserDataNotFound, InvalidToken } from './../../../errors/middlewares/jwt/RefreshJWTErrorHandle';
import { NextFunction, Request, Response } from "express";
import * as jwt from 'jsonwebtoken';
import { env } from "../../../env/index";
import { PrismaUserRepos } from "../../../repositories/prisma/prisma-users-repository";
import { PrismaJWTFact } from "../../../repositories/prisma/prisma-jwt-repository";

const userPrismaRepos = new PrismaUserRepos()


export const RefreshJWT = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { refreshToken: refreshTokenFromCookie } = req.cookies;

        if (!refreshTokenFromCookie) {
            throw new NoTokenFound();
        }

        const userData: any = jwt.verify(refreshTokenFromCookie, env.JWT_SECRET)

        if (!userData) {
            throw new NoUserData();
        }

        const user = await userPrismaRepos.findById(userData.sub.id)

        if (!user) {
            throw new UserDataNotFound();
        }

        const token = await PrismaJWTFact.jwtRepository().find(userData.sub.id, refreshTokenFromCookie)

        if (!token) {
            throw new InvalidToken();
        }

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

        await PrismaJWTFact.jwtRepository().update(user.id, refreshToken);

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
        res
            .status(400)
            .json({
                err: err.message,
                status: 4000
            })
    }
}