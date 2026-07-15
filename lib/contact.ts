import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Your name is required"),
  email: z.string().email("Use a valid email address"),
  message: z.string().min(10, "Share a little more context"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
