"use client";

import emailjs from "@emailjs/browser";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactFormValues } from "@/lib/contact";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  async function onSubmit(values: ContactFormValues) {
    setStatus("idle");
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      await new Promise((resolve) => setTimeout(resolve, 600));
      setStatus("error");
      reset();
      return;
    }

    try {
      await emailjs.send(serviceId, templateId, values, { publicKey });
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div>
        <label className="sr-only" htmlFor="name">
          Name
        </label>
        <Input
          id="name"
          placeholder="Name"
          autoComplete="name"
          {...register("name")}
        />
        {errors.name ? (
          <p className="mt-2 text-sm text-rose-300">{errors.name.message}</p>
        ) : null}
      </div>
      <div>
        <label className="sr-only" htmlFor="email">
          Email
        </label>
        <Input
          id="email"
          type="email"
          placeholder="Email"
          autoComplete="email"
          {...register("email")}
        />
        {errors.email ? (
          <p className="mt-2 text-sm text-rose-300">{errors.email.message}</p>
        ) : null}
      </div>
      <div>
        <label className="sr-only" htmlFor="message">
          Message
        </label>
        <Textarea
          id="message"
          placeholder="Tell me about the role, product, or project."
          {...register("message")}
        />
        {errors.message ? (
          <p className="mt-2 text-sm text-rose-300">{errors.message.message}</p>
        ) : null}
      </div>
      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Send className="size-4" />
        )}
        Send Message
      </Button>
      <div aria-live="polite" className="min-h-6 text-sm">
        {status === "success" ? (
          <p className="text-cyan-200">
            Your message has been sent successfully. We&apos;ll get back to you
            as soon as possible.
          </p>
        ) : null}
        {status === "error" ? (
          <p className="text-rose-300">
            Something failed. Try email directly for now.
          </p>
        ) : null}
      </div>
    </form>
  );
}
