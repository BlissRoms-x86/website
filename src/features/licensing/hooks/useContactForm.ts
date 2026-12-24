"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { type ContactValues, contactSchema } from "@/features/licensing/lib/contact-schema";

export function useContactForm() {
  return useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: { name: "", email: "", message: "" },
  });
}
