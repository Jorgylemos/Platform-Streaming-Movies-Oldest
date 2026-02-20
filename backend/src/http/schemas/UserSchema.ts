import { z } from 'zod'

const emails = ['@gmail.com', '@outlook.com']

export const registerSchema = z.object({
    name: z.string().min(4).max(14),
    email: z.string()
        .min(1, { message: "Preencha o campo" })
        .email("Não é um email válido")
        .refine((email) => {
            return emails.some((domain) => email.endsWith(domain))
        }, "Email inválido"),
    password: z.string().min(6).max(32),
    confirm: z.string().min(6).max(32)
}).refine((data) => data.password === data.confirm, {
    message: "As senhas não são iguais",
    path: ["confirm"]
})

export const authSchema = z.object({
    email: z.string()
        .min(1, { message: "Preencha o campo" })
        .email("Não é um email válido")
        .refine((email) => {
            return emails.some((domain) => email.endsWith(domain))
        }, "Email inválido"),
    password: z.string().min(6).max(32)
})