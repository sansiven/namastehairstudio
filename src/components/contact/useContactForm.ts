"use client";

import { useState, type FormEvent } from "react";

// Handles submitting the appointment form and tracks what to show the visitor.

export type FormStatus =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent" }
  | { state: "error"; message: string };

const CALL_US = "Something went wrong. Please call us instead.";

export function useContactForm() {
  const [status, setStatus] = useState<FormStatus>({ state: "idle" });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());

    setStatus({ state: "sending" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const { error } = await response.json().catch(() => ({ error: "" }));
        setStatus({ state: "error", message: error || CALL_US });
        return;
      }

      form.reset();
      setStatus({ state: "sent" });
    } catch {
      setStatus({ state: "error", message: CALL_US });
    }
  }

  return { status, submit };
}
