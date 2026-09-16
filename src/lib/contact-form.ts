export const contactLimits = {
  name: 80,
  email: 160,
  subject: 120,
  message: 2_000,
} as const;

export type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string;
};

export type ContactField = "name" | "email" | "subject" | "message";
export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export const contactFieldOrder: ContactField[] = ["name", "email", "subject", "message"];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getContactFormValues(input: unknown): ContactFormValues | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;

  const record = input as Record<string, unknown>;
  if (
    typeof record.name !== "string"
    || typeof record.email !== "string"
    || typeof record.message !== "string"
    || (record.subject !== undefined && typeof record.subject !== "string")
    || (record.company !== undefined && typeof record.company !== "string")
  ) {
    return null;
  }

  return {
    name: record.name.trim(),
    email: record.email.trim(),
    subject: typeof record.subject === "string" ? record.subject.trim() : "",
    message: record.message.trim(),
    company: typeof record.company === "string" ? record.company.trim() : "",
  };
}

export function validateContactForm(values: ContactFormValues): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  if (!values.name) errors.name = "Please enter your name.";
  else if (values.name.length < 2 || values.name.length > contactLimits.name) {
    errors.name = "Your name must be between 2 and 80 characters.";
  }

  if (!values.email || !emailPattern.test(values.email) || values.email.length > contactLimits.email) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.subject.length > contactLimits.subject) {
    errors.subject = "Your subject must be 120 characters or fewer.";
  }

  if (!values.message || values.message.length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  } else if (values.message.length > contactLimits.message) {
    errors.message = "Your message must be 2,000 characters or fewer.";
  }

  return errors;
}
