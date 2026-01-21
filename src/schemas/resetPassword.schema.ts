import { z } from "zod/v4";

export const resetPasswordSchema = z
    .object({
        password: z
            .string()
            .min(6, { message: "A senha deve ter pelo menos 6 caracteres" }),
        confirmPassword: z
            .string()
            .min(6, { message: "A confirmação deve ter pelo menos 6 caracteres" }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "As senhas não coincidem",
        path: ["confirmPassword"],
    });

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
