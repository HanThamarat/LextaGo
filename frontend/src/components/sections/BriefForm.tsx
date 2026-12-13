"use client";

import { useState, type FormEvent } from "react";
import { API_URL } from "@/lib/site";
import { SlashConfetti } from "@/components/motion/SlashConfetti";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/Icon";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import type { Dictionary } from "@/i18n/dictionaries/en";

type Status = "idle" | "sending" | "sent" | "error";

/** "Quick brief" form — posts a lead to the backend (POST /api/leads). */
export function BriefForm({ t }: { t: Dictionary["quote"]["form"] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>();

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    setError(undefined);
    try {
      const res = await fetch(`${API_URL}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "website" }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? t.error);
      }
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error && err.message !== "Failed to fetch" ? err.message : t.error);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5 rounded-xl bg-ink-950 p-6 sm:p-8">
      <h3 className="text-h4 text-paper-50">{t.title}</h3>
      <Input label={t.name} name="name" placeholder={t.namePlaceholder} autoComplete="name" required maxLength={120} />
      <Input
        label={t.email}
        name="email"
        type="email"
        placeholder={t.emailPlaceholder}
        autoComplete="email"
        required
        maxLength={200}
      />
      <Input
        label={t.scope}
        name="scope"
        placeholder={t.scopePlaceholder}
        required
        maxLength={500}
      />
      <Input
        label={t.budget}
        name="budget"
        inputMode="numeric"
        pattern="[0-9]*"
        placeholder={t.budgetPlaceholder}
        hint={t.budgetHint}
        maxLength={10}
      />
      <Textarea label={t.notes} name="notes" rows={3} placeholder={t.notesPlaceholder} maxLength={2000} />
      <div className="flex flex-wrap items-center gap-4 pt-1">
        <span className="relative inline-flex">
        <Button
          type="submit"
          variant="accent"
          disabled={status === "sending"}
          icon={
            status === "sending" ? (
              <span className="size-4 animate-spin rounded-full border-2 border-lime-400 border-t-transparent" />
            ) : status === "sent" ? (
              <CheckIcon size={18} strokeWidth={3} />
            ) : undefined
          }
        >
          {status === "sending" ? t.sending : status === "sent" ? t.sent : t.submit}
        </Button>
        {status === "sent" && <SlashConfetti />}
        </span>
        <p role="status" aria-live="polite" className="text-label-s">
          {status === "sent" && <span className="text-lime-ink">{t.success}</span>}
          {status === "error" && <span className="text-coral-500">{error}</span>}
        </p>
      </div>
    </form>
  );
}
