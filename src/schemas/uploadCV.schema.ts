import { z } from "zod/v4";

export const uploadCVSchema = z.object({
    url: z
        .url({ message: "URL inválida" }),
});

export type UploadCVFormData = z.infer<typeof uploadCVSchema>;
