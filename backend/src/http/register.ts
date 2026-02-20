import { Request, Response } from "express";
import { registerSchema } from "./schemas/UserSchema";
import { PrismaUserFactory } from '../use-cases/factories/prismaUserFactory';
import { RegisterFactory } from "../use-cases/factories/RegisterFactory";

export async function RegisterController(req: Request, res: Response) {
    try {
        const { name, email, password } = registerSchema.parse(req.body)

        const useFactory = new PrismaUserFactory()
        const registerFactory = RegisterFactory(useFactory)

        await registerFactory.registerUser({
            name,
            email,
            password
        })

        res
            .status(200)
            .json({
                status: 200,
                message: "Usuário criado com sucesso!"
            })

    } catch (err: Error | any) {
        const status = err.status || 500;

        res
            .status(status)
            .json({
                message: err.message || "Ocorreu um erro inesperado."
            })
    }
}