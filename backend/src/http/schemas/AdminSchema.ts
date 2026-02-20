import { z } from 'zod'

const emails = ['@gmail.com', '@outlook.com']

export const updateUserSchema = z.object({
    email: z.string()
        .min(1, { message: "Preencha o campo de email" })
        .email("Não é um email válido")
        .refine((email) => {
            return emails.some((domain) => email.endsWith(domain))
        }, "Email inválido"),
    newEmail: z.string()
        .email("Não é um email válido")
        .refine((email) => {
            return emails.some((domain) => email.endsWith(domain))
        }, "Email inválido")
        .optional(),
    newPassword: z.string()
        .min(6, { message: 'Preencha o campo da nova senha' })
        .max(32, { message: "A nova senha deve ter no máximo 32 caracteres" })
        .optional(),
}).refine((data) => data.newEmail || data.newPassword, {
    message: "Você deve preencher pelo menos um campo (novo email ou nova senha)",
    path: ["newEmail", "newPassword"], // Aponta os campos para o erro.
});