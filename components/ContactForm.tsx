"use client";

import { useEffect, useRef, useState } from "react";
import { copyTextSafe } from "@/lib/format";

const CONTACT_EMAIL = "mokshithnaik67@gmail.com";
const MAX_NAME_LEN = 100;
const MAX_EMAIL_LEN = 254;
const MAX_SUBJECT_LEN = 150;
const MAX_MESSAGE_LEN = 1500;
const MAX_MAILTO_LENGTH = 1800;

// Enforce 2+ char TLD and disallow leading/trailing/consecutive dots while supporting subdomains (e.g. .co.in)
const EMAIL_REGEX = /^[^\s@]+@(?:[^\s@.]+\.)+[^\s@.]{2,}$/;

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<ContactErrors>({});
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const [prepared, setPrepared] = useState(false);
  const [mailtoWarning, setMailtoWarning] = useState("");

  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const clearCopyTimer = () => {
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  };

  const getSanitizedValues = () => ({
    trimmedName: name.trim(),
    trimmedEmail: email.trim(),
    sanitizedSubject: subject.replace(/\r?\n/g, " ").trim(),
    trimmedMessage: message.trim(),
  });

  const validate = (): boolean => {
    const { trimmedName, trimmedEmail, sanitizedSubject, trimmedMessage } =
      getSanitizedValues();
    const errs: ContactErrors = {};

    if (!trimmedName) {
      errs.name = "Please enter your name.";
    } else if (trimmedName.length > MAX_NAME_LEN) {
      errs.name = `Name must be at most ${MAX_NAME_LEN} characters.`;
    }

    if (!trimmedEmail) {
      errs.email = "Please enter your email address.";
    } else if (trimmedEmail.length > MAX_EMAIL_LEN) {
      errs.email = `Email must be at most ${MAX_EMAIL_LEN} characters.`;
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errs.email = "Please enter a valid email address.";
    }

    if (!sanitizedSubject) {
      errs.subject = "Please enter a subject.";
    } else if (sanitizedSubject.length > MAX_SUBJECT_LEN) {
      errs.subject = `Subject must be at most ${MAX_SUBJECT_LEN} characters.`;
    }

    if (!trimmedMessage) {
      errs.message = "Please enter your message.";
    } else if (trimmedMessage.length < 10) {
      errs.message = "Message must be at least 10 characters long.";
    } else if (trimmedMessage.length > MAX_MESSAGE_LEN) {
      errs.message = `Message must be at most ${MAX_MESSAGE_LEN} characters.`;
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const getMailtoUrl = () => {
    const { trimmedName, trimmedEmail, sanitizedSubject, trimmedMessage } =
      getSanitizedValues();
    const bodyContent = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`;
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      sanitizedSubject
    )}&body=${encodeURIComponent(bodyContent)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const mailtoUrl = getMailtoUrl();
    if (mailtoUrl.length > MAX_MAILTO_LENGTH) {
      setPrepared(false);
      setMailtoWarning(
        `Your message creates a ${mailtoUrl.length.toLocaleString("en-IN")}-character email link (over the ${MAX_MAILTO_LENGTH.toLocaleString("en-IN")}-character limit), which many email clients truncate. Please use "Copy Formatted Text" below and paste it into your email client, or shorten your message.`
      );
      return;
    }

    setMailtoWarning("");
    setPrepared(true);
    window.location.href = mailtoUrl;
  };

  const handleCopy = async () => {
    if (!validate()) return;
    const { trimmedName, trimmedEmail, sanitizedSubject, trimmedMessage } =
      getSanitizedValues();
    const fullText = `To: ${CONTACT_EMAIL}\nSubject: ${sanitizedSubject}\nFrom: ${trimmedName} (${trimmedEmail})\n\nMessage:\n${trimmedMessage}`;

    clearCopyTimer();
    const res = await copyTextSafe(fullText);
    if (res.ok) {
      setCopied(true);
      setCopyError("");
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 4000);
    } else {
      setCopied(false);
      setCopyError(res.error ?? "Unable to copy message text to clipboard.");
      copyTimerRef.current = setTimeout(() => {
        setCopyError("");
        copyTimerRef.current = null;
      }, 5000);
    }
  };

  const handleClear = () => {
    clearCopyTimer();
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setErrors({});
    setCopied(false);
    setCopyError("");
    setPrepared(false);
    setMailtoWarning("");
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8 shadow-xl">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-2">Prepare a Message</h2>
        <p className="text-xs text-gray-400 leading-relaxed">
          Fill out the fields below to prepare your message. This form does not submit data to a ToolHub server or database. Clicking &quot;Open in Email Client&quot; creates a pre-filled draft in your device&apos;s email program, where you can review and send the email yourself.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-gray-300 mb-1.5">
            Your Name{" "}
            <span aria-hidden="true" className="text-red-400">
              *
            </span>
            <span className="sr-only">(required)</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            maxLength={MAX_NAME_LEN}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setPrepared(false);
              setMailtoWarning("");
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="e.g. Ramesh Kumar"
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`w-full bg-gray-950 border text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus-visible:ring-2 transition-colors ${
              errors.name
                ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
            }`}
          />
          <div className="min-h-[1.25rem] mt-1">
            {errors.name && (
              <p id="contact-name-error" role="alert" className="text-red-400 text-xs">
                {errors.name}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-gray-300 mb-1.5">
            Your Email Address{" "}
            <span aria-hidden="true" className="text-red-400">
              *
            </span>
            <span className="sr-only">(required)</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            maxLength={MAX_EMAIL_LEN}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setPrepared(false);
              setMailtoWarning("");
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            placeholder="you@example.com"
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`w-full bg-gray-950 border text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus-visible:ring-2 transition-colors ${
              errors.email
                ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
            }`}
          />
          <div className="min-h-[1.25rem] mt-1">
            {errors.email && (
              <p id="contact-email-error" role="alert" className="text-red-400 text-xs">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-sm font-medium text-gray-300 mb-1.5">
            Subject{" "}
            <span aria-hidden="true" className="text-red-400">
              *
            </span>
            <span className="sr-only">(required)</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            maxLength={MAX_SUBJECT_LEN}
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value.replace(/\r?\n/g, " "));
              setPrepared(false);
              setMailtoWarning("");
              if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
            }}
            placeholder="Tool request / Suggestion / Feedback"
            aria-required="true"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            className={`w-full bg-gray-950 border text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus-visible:ring-2 transition-colors ${
              errors.subject
                ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
            }`}
          />
          <div className="min-h-[1.25rem] mt-1">
            {errors.subject && (
              <p id="contact-subject-error" role="alert" className="text-red-400 text-xs">
                {errors.subject}
              </p>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label htmlFor="contact-message" className="block text-sm font-medium text-gray-300">
              Message{" "}
              <span aria-hidden="true" className="text-red-400">
                *
              </span>
              <span className="sr-only">(required)</span>
            </label>
            <span
              id="contact-message-count"
              className="text-xs text-gray-400 font-mono tabular-nums"
            >
              {message.length} / {MAX_MESSAGE_LEN}
            </span>
          </div>
          <textarea
            id="contact-message"
            rows={5}
            maxLength={MAX_MESSAGE_LEN}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setPrepared(false);
              setMailtoWarning("");
              if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
            }}
            placeholder="Describe your suggestion or feedback in detail..."
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : "contact-message-count"
            }
            className={`w-full bg-gray-950 border text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus-visible:ring-2 transition-colors resize-y ${
              errors.message
                ? "border-red-500 focus:border-red-400 focus-visible:ring-red-400"
                : "border-gray-700 focus:border-blue-500 focus-visible:ring-blue-400"
            }`}
          />
          <div className="min-h-[1.25rem] mt-1">
            {errors.message && (
              <p id="contact-message-error" role="alert" className="text-red-400 text-xs">
                {errors.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            Open in Email Client →
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="bg-gray-800 hover:bg-gray-700 text-gray-200 font-semibold py-3 px-4 rounded-xl border border-gray-700 transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            {copied ? "✓ Copied to Clipboard" : "Copy Formatted Text"}
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="bg-gray-800/60 hover:bg-gray-700/80 text-gray-300 hover:text-white font-semibold py-3 px-4 rounded-xl border border-gray-700 transition-colors text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            Clear Form
          </button>
        </div>

        {copyError && (
          <div
            role="alert"
            className="p-3 bg-red-950/60 border border-red-800 rounded-xl text-xs text-red-300 mt-2"
          >
            {copyError}
          </div>
        )}

        {mailtoWarning && (
          <div
            role="alert"
            className="p-3 bg-yellow-950/50 border border-yellow-700/70 rounded-xl text-xs text-yellow-200 mt-2 leading-relaxed"
          >
            {mailtoWarning}
          </div>
        )}

        {prepared && (
          <div
            role="status"
            aria-live="polite"
            className="p-3 bg-blue-950/40 border border-blue-800/60 rounded-xl text-xs text-blue-300 mt-2 leading-relaxed"
          >
            Your email client has been triggered with your pre-filled message. Please review and click send in your email application. If your mail client did not open automatically, click <strong>Copy Formatted Text</strong> above and send directly to{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline font-semibold rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </div>
        )}
      </form>
    </div>
  );
}
