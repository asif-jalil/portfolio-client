"use client";

import { useState } from "react";
import { ArrowUpRight, Loader2, Check } from "lucide-react";
import { profile } from "@/data/profile";
import { Magnetic } from "./Magnetic";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    console.log("logging", fd.get("website_hp"));
    

    // Honeypot — bots fill hidden fields, humans don't. Uses a non-standard
    // field name so browser autofill never touches it (a "company" field gets
    // autofilled and would falsely flag real visitors).
    if ((fd.get("website_hp") as string)?.length) {
      setStatus("success");
      form.reset();
      return;
    }

    setStatus("loading");
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          subject: fd.get("subject"),
          message: fd.get("message"),
        }),
      });

      const data = (await res.json().catch(() => null)) as
        | { ok?: true; error?: string }
        | null;

      console.log("data", data, res.ok);
      

      if (!res.ok) {
        throw new Error(data?.error ?? "Failed to send message.");
      }

      setStatus("success");
      form.reset();
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Something went wrong.");
    }
  };

  const disabled = status === "loading";

  return (
    <form onSubmit={onSubmit}>
      {/* honeypot — hidden from humans & autofill; only bots fill it */}
      <div aria-hidden className="absolute -left-[9999px] top-0 h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input
            type="text"
            name="website_hp"
            tabIndex={-1}
            autoComplete="off"
            data-lpignore="true"
            data-1p-ignore="true"
          />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field name="name" label="Name" required disabled={disabled} />
        <Field
          name="email"
          type="email"
          label="Email"
          required
          disabled={disabled}
        />
      </div>
      <div className="mt-6">
        <Field name="subject" label="Subject" disabled={disabled} />
      </div>
      <div className="mt-6">
        <Field name="message" label="Message" textarea required disabled={disabled} />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
        <div className="flex items-center gap-4">
          <Magnetic strength={0.2}>
            <button
              type="submit"
              disabled={disabled}
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-fg px-6 text-sm font-medium text-bg transition-opacity disabled:opacity-60"
            >
              {status === "loading"
                ? "Sending"
                : status === "success"
                  ? "Sent"
                  : "Send message"}
              {status === "loading" ? (
                <Loader2 className="size-4 animate-spin" />
              ) : status === "success" ? (
                <Check className="size-4" />
              ) : (
                <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
              )}
            </button>
          </Magnetic>
          <Status status={status} error={error} />
        </div>

        <a
          href={`mailto:${profile.email}`}
          className="font-display text-lg underline-grow sm:text-xl"
        >
          {profile.email}
        </a>
      </div>
    </form>
  );
}

function Status({ status, error }: { status: Status; error: string | null }) {
  const text =
    status === "success"
      ? "Got it — I'll get back to you soon."
      : status === "error"
        ? (error ?? "Something went wrong.")
        : status === "loading"
          ? "Sending…"
          : "";
  if (!text) return <span aria-hidden />;
  return (
    <p
      role="status"
      aria-live="polite"
      className="font-mono text-[10px] uppercase tracking-[0.25em] text-fg-muted"
    >
      {text}
    </p>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  textarea,
  disabled,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  disabled?: boolean;
}) {
  const id = `cf-${name}`;
  const cls =
    "w-full bg-transparent border-b border-line-2 py-2.5 text-base text-fg outline-none transition-colors placeholder:text-fg-subtle focus:border-fg disabled:opacity-50 resize-none";
  return (
    <div className="grid gap-2.5">
      <label
        htmlFor={id}
        className="block font-mono text-[10px] uppercase tracking-[0.3em] text-fg-subtle"
      >
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      {textarea ? (
        <textarea id={id} name={name} required={required} disabled={disabled} rows={4} className={cls} />
      ) : (
        <input id={id} name={name} type={type} required={required} disabled={disabled} className={cls} />
      )}
    </div>
  );
}
