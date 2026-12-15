"use client";

import FormField from "@/components/contact/FormField";
import { useContactForm } from "@/components/contact/useContactForm";

export default function AppointmentForm({
  serviceOptions,
}: {
  serviceOptions: string[];
}) {
  const { status, submit } = useContactForm();
  const isSending = status.state === "sending";

  return (
    <form onSubmit={submit} className="flex flex-col gap-4 md:gap-5">
      <FormField id="appointment-name" label="Your name">
        <input
          id="appointment-name"
          name="name"
          type="text"
          required
          maxLength={120}
          autoComplete="name"
          className="form-control"
        />
      </FormField>

      <FormField id="appointment-contact" label="Phone or email">
        <input
          id="appointment-contact"
          name="contact"
          type="text"
          required
          maxLength={160}
          autoComplete="email"
          className="form-control"
        />
      </FormField>

      <FormField id="appointment-service" label="Service">
        <select
          id="appointment-service"
          name="service"
          className="form-control"
        >
          {serviceOptions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </FormField>

      <FormField id="appointment-message" label="Preferred day and time">
        <textarea
          id="appointment-message"
          name="message"
          rows={3}
          maxLength={2000}
          className="form-textarea"
        />
      </FormField>

      {/* Hidden from people; bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Company
          <input name="company" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={isSending}
        className="min-h-12 w-full rounded-full bg-gold-deep px-8 font-medium text-ivory transition-colors hover:bg-ink disabled:opacity-70 md:w-auto md:self-start"
      >
        {isSending ? "Sending..." : "Send request"}
      </button>

      <p role="status" className="min-h-6 text-[15px] text-ink">
        {status.state === "sent" &&
          "Thank you. We have your request and will be in touch soon."}
        {status.state === "error" && status.message}
      </p>
    </form>
  );
}
