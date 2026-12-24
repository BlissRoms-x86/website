"use client";

import type { Icon } from "@phosphor-icons/react";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { UserIcon } from "@phosphor-icons/react/dist/ssr/User";
import { toast } from "sonner";

import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Button } from "@/components/ui/button";
import { FieldError, fieldAttributes } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { useContactForm } from "@/features/licensing/hooks/useContactForm";
import { type ContactValues, licensingDraft } from "@/features/licensing/lib/contact-schema";

import { contactEmails } from "@/config/routes";

import { mailto } from "@/lib/mailto";

type ContactField = Readonly<{
  id: Exclude<keyof ContactValues, "message">;
  label: string;
  placeholder: string;
  type: "text" | "email";
  icon: Icon;
}>;

const fields: readonly ContactField[] = [
  { id: "name", label: "Your name", placeholder: "Full name", type: "text", icon: UserIcon },
  {
    id: "email",
    label: "Email address",
    placeholder: "you@company.com",
    type: "email",
    icon: EnvelopeSimpleIcon,
  },
];

export function ContactForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useContactForm();
  function openDraft(values: ContactValues) {
    try {
      window.location.assign(licensingDraft(values));
    } catch {
      const message = "Couldn’t open your email app. Use the address below.";
      setError("root.email", { message });
      toast.error(message, { id: "licensing-draft" });
      return;
    }
    toast.info("Finish sending in your email app.", { id: "licensing-draft" });
  }
  return (
    <Section contained={false} id="contact">
      <SectionHeading
        emphasis="team."
        description="Tell us what you’re building and how you plan to use Bliss OS."
      >
        Ask the
      </SectionHeading>
      <form
        noValidate
        action={`mailto:${contactEmails.licensing}`}
        method="post"
        encType="text/plain"
        onSubmit={handleSubmit(openDraft, () => {
          toast.error("Check the highlighted fields.", { id: "licensing-draft" });
        })}
        className="mt-8 grid gap-6 text-[15px] font-semibold text-ink sm:grid-cols-2 sm:gap-x-5"
      >
        {fields.map(({ id, type, label, placeholder, icon: Icon }) => (
          <div key={id} className="min-w-0">
            <Label htmlFor={id}>{label}</Label>
            <div className="relative">
              <Icon
                aria-hidden="true"
                size={20}
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                {...fieldAttributes(id, errors[id]?.message)}
                {...register(id)}
                required
                type={type}
                autoComplete={id}
                placeholder={placeholder}
                className="pl-12"
              />
            </div>
            <FieldError id={id} message={errors[id]?.message} />
          </div>
        ))}
        <div className="sm:col-span-2">
          <Label htmlFor="message">Your question</Label>
          <Textarea
            {...register("message")}
            {...fieldAttributes("message", errors.message?.message)}
            required
            rows={5}
            className="min-h-36 resize-y"
            placeholder="Which devices, changes or licensing terms would you like to discuss?"
          />
          <FieldError id="message" message={errors.message?.message} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-5 sm:col-span-2">
          <Button variant="primary" type="submit" disabled={isSubmitting} className="max-sm:w-full">
            Open email app <ArrowUpRightIcon size={19} aria-hidden="true" />
          </Button>
          <div
            className="text-sm font-normal text-muted-foreground max-sm:w-full max-sm:text-center"
            aria-live="polite"
          >
            {errors.root?.email?.message ??
              (isSubmitSuccessful
                ? "No draft? Email us directly at"
                : "Or email us directly at")}{" "}
            <a
              className="font-semibold text-brand hover:underline"
              href={mailto(contactEmails.licensing, "Licensing Inquiry")}
            >
              {contactEmails.licensing}
            </a>
          </div>
        </div>
      </form>
    </Section>
  );
}
