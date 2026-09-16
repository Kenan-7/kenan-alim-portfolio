"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, FileText, LoaderCircle, Mail, Send } from "lucide-react";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub, SiLeetcode } from "react-icons/si";
import { KaMark } from "@/components/brand/KaMark";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";
import { contactData, gmailComposeUrl } from "@/data/contact";
import {
  contactFieldOrder,
  contactLimits,
  validateContactForm,
  type ContactField,
  type ContactFieldErrors,
  type ContactFormValues,
} from "@/lib/contact-form";

type FormStatus = "idle" | "submitting" | "success" | "error";

type ContactApiResponse = {
  ok?: boolean;
  fieldErrors?: ContactFieldErrors;
  message?: string;
  code?: string;
};

const defaultErrorMessage = "Your message could not be sent. Please try again.";

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  company: "",
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState(defaultErrorMessage);
  const formRef = useRef<HTMLFormElement>(null);
  const reducedMotion = useHydratedReducedMotion();

  function focusFirstInvalid(fieldErrors: ContactFieldErrors) {
    const firstInvalid = contactFieldOrder.find((field) => fieldErrors[field]);
    if (!firstInvalid) return;
    window.requestAnimationFrame(() => {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
    });
  }

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as keyof ContactFormValues;
    const value = event.target.value;

    setValues((current) => ({ ...current, [field]: value }));

    if (field !== "company" && errors[field as ContactField]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field as ContactField];
        return next;
      });
    }

    if (status === "success" || status === "error") setStatus("idle");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const trimmedValues: ContactFormValues = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
      company: values.company.trim(),
    };
    const fieldErrors = validateContactForm(trimmedValues);

    if (Object.keys(fieldErrors).length > 0) {
      setValues(trimmedValues);
      setErrors(fieldErrors);
      setStatus("idle");
      focusFirstInvalid(fieldErrors);
      return;
    }

    setStatus("submitting");
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(trimmedValues),
      });
      const result = (await response.json().catch(() => null)) as ContactApiResponse | null;

      if (!response.ok || result?.ok !== true) {
        if (result?.fieldErrors) {
          setErrors(result.fieldErrors);
          focusFirstInvalid(result.fieldErrors);
        }
        setErrorMessage(
          result?.code === "not_configured"
            ? "Email delivery is not configured yet. Please use Email Me instead."
            : result?.message || defaultErrorMessage,
        );
        setStatus("error");
        return;
      }

      setValues(initialValues);
      setStatus("success");
    } catch {
      setErrorMessage(defaultErrorMessage);
      setStatus("error");
    }
  }

  const buttonState = status === "submitting"
    ? { label: "SENDING…", Icon: LoaderCircle }
    : status === "success"
      ? { label: "MESSAGE SENT", Icon: Check }
      : { label: "SEND MESSAGE", Icon: Send };

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-grid" aria-hidden="true" />
      <div className="contact-layout">
        <div className="contact-intro">
          <span className="section-index">06 / CONTACT</span>
          <h2 id="contact-title">Let’s build something<br /><em>useful.</em></h2>
          <p>I’m currently an IT intern at Fulton County Government and a Computer Science student in the Atlanta area. I’m open to future software engineering internships and opportunities to contribute to practical web and AI projects.</p>
          <div className="contact-availability"><i />OPEN TO FUTURE OPPORTUNITIES</div>
        </div>

        <nav className="contact-socials" aria-label="Kenan Alim contact actions">
          {contactData.email && gmailComposeUrl && (
            <a
              className="contact-email"
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Email Kenan Alim using Gmail"
            >
              <Mail aria-hidden="true" />
              <span><strong>Email Me</strong><small>{contactData.email}</small></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          )}
          {contactData.resume && (
            <a
              className="contact-resume"
              href={contactData.resume}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kenan Alim résumé, opens in a new tab"
            >
              <FileText aria-hidden="true" />
              <span><strong>RESUME</strong><small>View résumé</small></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          )}
          <div className="contact-social-profiles">
            <a
              href={contactData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect professionally with Kenan Alim on LinkedIn, opens in a new tab"
            >
              <FaLinkedinIn aria-hidden="true" />
              <span><strong>LINKEDIN</strong><small>Connect professionally</small></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a
              href={contactData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Kenan Alim’s code and projects on GitHub, opens in a new tab"
            >
              <SiGithub aria-hidden="true" />
              <span><strong>GITHUB</strong><small>View my code and projects</small></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a
              href={contactData.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Kenan Alim’s algorithms and problem-solving on LeetCode, opens in a new tab"
            >
              <SiLeetcode aria-hidden="true" />
              <span><strong>LEETCODE</strong><small>Algorithms & problem-solving</small></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </nav>

        <form
          className="contact-form"
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          aria-busy={status === "submitting"}
        >
          <div className="contact-form-heading">
            <div>
              <span>DIRECT MESSAGE</span>
              <h3>Send a message</h3>
            </div>
            <i aria-hidden="true" />
          </div>

          <div className="contact-form-grid">
            <div className="contact-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                autoComplete="name"
                maxLength={contactLimits.name}
                disabled={status === "submitting"}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                required
              />
              {errors.name && <p className="contact-field-error" id="contact-name-error">{errors.name}</p>}
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                inputMode="email"
                value={values.email}
                onChange={handleChange}
                autoComplete="email"
                maxLength={contactLimits.email}
                disabled={status === "submitting"}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                required
              />
              {errors.email && <p className="contact-field-error" id="contact-email-error">{errors.email}</p>}
            </div>

            <div className="contact-field contact-field-wide">
              <label htmlFor="contact-subject">Subject <small>Optional</small></label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={handleChange}
                autoComplete="off"
                maxLength={contactLimits.subject}
                disabled={status === "submitting"}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "contact-subject-error" : undefined}
              />
              {errors.subject && <p className="contact-field-error" id="contact-subject-error">{errors.subject}</p>}
            </div>

            <div className="contact-field contact-field-wide">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={values.message}
                onChange={handleChange}
                autoComplete="off"
                maxLength={contactLimits.message}
                disabled={status === "submitting"}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                required
              />
              {errors.message && <p className="contact-field-error" id="contact-message-error">{errors.message}</p>}
            </div>
          </div>

          <div className="contact-honeypot" aria-hidden="true">
            <label htmlFor="contact-company">Company</label>
            <input
              id="contact-company"
              name="company"
              type="text"
              value={values.company}
              onChange={handleChange}
              autoComplete="off"
              tabIndex={-1}
            />
          </div>

          <button
            className={`contact-submit${status === "success" ? " is-success" : ""}`}
            type="submit"
            disabled={status === "submitting" || status === "success"}
            aria-busy={status === "submitting"}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={status === "error" ? "idle" : status}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
                transition={{ duration: reducedMotion ? 0.1 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <buttonState.Icon className={status === "submitting" ? "contact-spinner" : undefined} aria-hidden="true" />
                {buttonState.label}
              </motion.span>
            </AnimatePresence>
          </button>

          <div className="contact-form-feedback" aria-live="polite" aria-atomic="true">
            {status === "success" && (
              <p className="is-success">Thanks — your message was sent successfully. I’ll get back to you as soon as possible.</p>
            )}
            {status === "error" && (
              <p className="is-error">{errorMessage}</p>
            )}
          </div>
        </form>
      </div>

      <div className="contact-meta">
        <a className="back-to-top" href="#top">Back to top <ArrowUpRight aria-hidden="true" /></a>
      </div>

      <footer className="site-footer">
        <a href="#top" aria-label="Kenan Alim home"><KaMark /></a>
        <span>KENAN ALIM © 2026</span>
        <span>ATLANTA AREA · GEORGIA</span>
      </footer>
    </section>
  );
}
