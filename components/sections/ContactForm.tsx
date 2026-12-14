"use client";

import { useState, type FormEvent } from "react";
import { WaxSeal } from "@/components/decor/WaxSeal";
import { Button } from "@/components/ui/Button";

type FormStatus = "idle" | "submitting" | "success" | "error";

export interface ContactFormProps {
  fallbackEmail: string;
}

/**
 * Underline-only contact form powered by Web3Forms with honeypot spam field.
 * On success, replaces the form with a wax seal stamp + confirmation message.
 */
export function ContactForm({ fallbackEmail }: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState<string>("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (formData.get("botcheck")) {
      setStatus("success");
      setFeedback("Received. I’ll reply within two days.");
      form.reset();
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      setStatus("error");
      setFeedback(`That didn’t send. Email me directly at ${fallbackEmail}.`);
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      formData.append("access_key", accessKey);
      formData.append("subject", "New message from Tevin Windsor portfolio");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success) {
        setStatus("success");
        setFeedback("Received. I’ll reply within two days.");
        form.reset();
      } else {
        setStatus("error");
        setFeedback(`That didn’t send. Email me directly at ${fallbackEmail}.`);
      }
    } catch {
      setStatus("error");
      setFeedback(`That didn’t send. Email me directly at ${fallbackEmail}.`);
    }
  }

  if (status === "success") {
    return (
      <div
        aria-live="polite"
        className="flex flex-col items-start gap-6 py-8"
      >
        <div className="wax-stamp-enter -rotate-8">
          <WaxSeal size={132} />
        </div>
        <p className="font-sans text-xl font-medium text-ink">{feedback}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      {/* Honeypot field */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div>
        <label
          htmlFor="contact-name"
          className="block font-mono text-[11px] uppercase tracking-[0.18em] text-ink/75"
        >
          (01) Your name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Your name"
          className="mt-2 w-full border-0 border-b border-ink/30 bg-transparent px-0 py-3 text-base text-ink placeholder:text-ink/40 focus:border-b-2 focus:border-cherry focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block font-mono text-[11px] uppercase tracking-[0.18em] text-ink/75"
        >
          (02) Your email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="mt-2 w-full border-0 border-b border-ink/30 bg-transparent px-0 py-3 text-base text-ink placeholder:text-ink/40 focus:border-b-2 focus:border-cherry focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-[11px] uppercase tracking-[0.18em] text-ink/75"
        >
          (03) What are we making?
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          placeholder="Tell me a little about your project..."
          className="mt-2 w-full resize-y border-0 border-b border-ink/30 bg-transparent px-0 py-3 text-base text-ink placeholder:text-ink/40 focus:border-b-2 focus:border-cherry focus:outline-none"
        />
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending…" : "Send message →"}
        </Button>
      </div>

      <div aria-live="polite" className="min-h-[1.5rem]">
        {status === "error" && feedback && (
          <p className="font-mono text-xs tracking-[0.04em] text-cherry-deep">
            {feedback}
          </p>
        )}
      </div>
    </form>
  );
}
