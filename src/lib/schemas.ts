import { z } from "zod";

export const newsletterSchema = z.object({
  email: z.string().email("E-mail inválido. Verifique e tente novamente."),
});

export type NewsletterFormData = z.infer<typeof newsletterSchema>;
