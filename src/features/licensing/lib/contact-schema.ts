import { z } from "zod";

import { contactEmails } from "@/config/routes";

import { mailto } from "@/lib/mailto";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100, "Use 100 characters or fewer."),
  email: z.string().trim().pipe(z.email("Enter a valid email address.")),
  message: z
    .string()
    .trim()
    .min(1, "Tell us what you’d like to ask.")
    .max(1200, "Keep your message under 1,200 characters."),
});
export type ContactValues = z.infer<typeof contactSchema>;

export function licensingDraft({ name, email, message }: ContactValues) {
  const body = [message, "", name, email].join("\r\n");
  return mailto(contactEmails.licensing, "Licensing inquiry", body);
}
