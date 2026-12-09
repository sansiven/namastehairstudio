// The shape of an appointment request, and the checks applied to it.
// Used by the API route; kept separate so it is easy to read and test.

export type ContactRequest = {
  name: string;
  contact: string;
  service: string;
  message: string;
};

type Cleaned = { ok: true; request: ContactRequest } | { ok: false; error: string };

const MAX = { name: 120, contact: 160, service: 80, message: 2000 };

// Turn any value into trimmed text of at most `max` characters.
function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

// Names, contact details and the service go into an email subject or
// header, so line breaks are removed from them.
function cleanSingleLine(value: unknown, max: number): string {
  return cleanText(value, max).replace(/[\r\n]+/g, " ");
}

// Bots fill in every field, including the hidden "company" one.
export function looksLikeBot(body: Record<string, unknown>): boolean {
  return cleanText(body.company, 200) !== "";
}

export function cleanContactRequest(body: Record<string, unknown>): Cleaned {
  const request: ContactRequest = {
    name: cleanSingleLine(body.name, MAX.name),
    contact: cleanSingleLine(body.contact, MAX.contact),
    service: cleanSingleLine(body.service, MAX.service),
    message: cleanText(body.message, MAX.message),
  };

  if (!request.name || !request.contact) {
    return {
      ok: false,
      error: "Please add your name and a phone number or email.",
    };
  }
  return { ok: true, request };
}
