/** Validation for the contact form. Limits are kept modest because mailto: links have URL-length limits. */

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  subject: 150,
  message: 1500,
  messageMin: 10,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(form: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  const name = form.name.trim();
  const email = form.email.trim();
  const subject = form.subject.trim();
  const message = form.message.trim();

  if (!name) errors.name = "Enter your name.";
  else if (name.length > CONTACT_LIMITS.name) errors.name = "Name is too long.";

  if (!email) errors.email = "Enter your email.";
  else if (email.length > CONTACT_LIMITS.email || !EMAIL_RE.test(email))
    errors.email = "Enter a valid email address.";

  if (!subject) errors.subject = "Add a subject.";
  else if (subject.length > CONTACT_LIMITS.subject) errors.subject = "Subject is too long.";

  if (!message) errors.message = "Add a short message.";
  else if (message.length < CONTACT_LIMITS.messageMin)
    errors.message = `Message should be at least ${CONTACT_LIMITS.messageMin} characters.`;
  else if (message.length > CONTACT_LIMITS.message) errors.message = "Message is too long.";

  return errors;
}
