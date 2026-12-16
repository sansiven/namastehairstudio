import type { ContactRequest } from "@/lib/contact-request";

// Emails an appointment request to the studio using Resend.
// Needs RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL (.env.example).

export type SendResult = "sent" | "not-configured" | "failed";

function buildEmailText(request: ContactRequest): string {
  return [
    `Name: ${request.name}`,
    `Phone or email: ${request.contact}`,
    `Service: ${request.service}`,
    "",
    request.message || "(no message)",
  ].join("\n");
}

// True for "name@example.com"; false for phone numbers.
function looksLikeEmail(value: string): boolean {
  return /^\S+@\S+\.\S+$/.test(value);
}

export async function sendAppointmentEmail(
  request: ContactRequest,
): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) return "not-configured";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject: `New appointment request from ${request.name}`,
      text: buildEmailText(request),
      ...(looksLikeEmail(request.contact) && { reply_to: request.contact }),
    }),
  });

  if (!response.ok) {
    // Shows in the server log (and Vercel logs) so a failure can be diagnosed.
    console.error("Resend failed:", response.status, await response.text());
    return "failed";
  }
  return "sent";
}
