import { z } from 'zod'

export const JWTVerifySchema = z.object({
    accessToken: z.string().min(1, 'Token é obrigatório')
})