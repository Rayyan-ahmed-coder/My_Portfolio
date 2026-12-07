import {
  ArrowDownRight,
  ArrowUpRight,
  AtSign,
  Check,
  CircleUser,
  Copy,
  Download,
  FileUser,
  GitBranch,
  Mail,
  MessageSquareText,
  Send,
} from "lucide-react";
import type React from "react";
import { useEffect, useRef, useState } from "react";
import { CONFIG, RESUME_PDF_FILE } from "../core/config";
import { debug, reportError } from "../core/logger.js";

type FormStatus = "idle" | "submitting" | "success" | "email" | "error";
type CopyStatus = "idle" | "copied" | "error";

const EMAIL_ADDRESS = CONFIG.PUBLIC_EMAIL.trim();
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export default function ContactSection(): React.JSX.Element {
  const copyTimeoutRef = useRef<number | null>(null);
  const isSubmittingRef = useRef(false);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [messageLength, setMessageLength] = useState<number>(0);
  const resumeURL = `${import.meta.env.BASE_URL}${RESUME_PDF_FILE}`;

  useEffect(
    () => () => {
      if (copyTimeoutRef.current) window.clearTimeout(copyTimeoutRef.current);
    },
    [],
  );

  const formLoadedAtRef = useRef<number>(Date.now());

  const handleCopyEmail = async (): Promise<void> => {
    if (copyTimeoutRef.current) window.clearTimeout(copyTimeoutRef.current);

    let nextCopyStatus: CopyStatus;
    try {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
      } else {
        const previouslyFocused = document.activeElement;
        const textArea = document.createElement("textarea");
        textArea.value = EMAIL_ADDRESS;
        textArea.setAttribute("readonly", "");
        Object.assign(textArea.style, { position: "fixed", opacity: "0" });
        document.body.appendChild(textArea);
        try {
          textArea.select();
          if (!document.execCommand("copy")) throw new Error("The browser denied clipboard access.");
        } finally {
          document.body.removeChild(textArea);
          if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
        }
      }

      nextCopyStatus = "copied";
    } catch (error) {
      reportError("clipboard", "Could not copy the contact email", error);
      nextCopyStatus = "error";
    }

    setCopyStatus(nextCopyStatus);
    copyTimeoutRef.current = window.setTimeout(() => {
      setCopyStatus("idle");
      copyTimeoutRef.current = null;
    }, 2_000);
  };

  const handleFormSubmit = async (e: React.SubmitEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
    if (isSubmittingRef.current) return;

    const form = e.currentTarget;
    const honeypot = (form.elements.namedItem("website") as HTMLInputElement | null)?.value;
    const submittedTooFast = Date.now() - formLoadedAtRef.current < 1750;

    if (honeypot || submittedTooFast) {
      form.reset();
      setMessageLength(0);
      setFormStatus("success"); // Fake success so bots think it worked
      return;
    }

    const nameInput = ((form.elements.namedItem("name") as HTMLInputElement | null)?.value.trim() || "Visitor").slice(
      0,
      100,
    );
    const emailInput = ((form.elements.namedItem("email") as HTMLInputElement | null)?.value.trim() || "").slice(
      0,
      254,
    );
    const messageInput = ((form.elements.namedItem("message") as HTMLTextAreaElement | null)?.value.trim() || "").slice(
      0,
      500,
    );

    if (!nameInput || !emailInput || !messageInput) {
      setFormStatus("error");
      form.reportValidity();
      return;
    }

    if (!ACCESS_KEY) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${nameInput}`);
      const body = encodeURIComponent(`Name: ${nameInput}\nEmail: ${emailInput}\n\n${messageInput}`);

      window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
      form.reset();
      setMessageLength(0);
      setFormStatus("email");
      return;
    }

    isSubmittingRef.current = true;
    setFormStatus("submitting");

    try {
      const data = new FormData();
      data.append("access_key", ACCESS_KEY.trim());
      data.append("name", nameInput);
      data.append("email", emailInput);
      data.append("message", messageInput);
      data.append("subject", `💼 Portfolio Inquiry from ${nameInput}`);
      data.append("from_name", "Rayyan Portfolio");
      data.append("replyto", emailInput);

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        body: data,
      });

      const result: { success?: boolean | string; message?: string; status?: string } = await response.json();
      const isSubmissionSuccessful =
        result.success === true ||
        result.success === "true" ||
        result.status === "success" ||
        result.success === "success";

      if (!response.ok || !isSubmissionSuccessful) {
        throw new Error(result.message || result.status || `HTTP Error Status: ${response.status}`);
      }

      form.reset();
      setMessageLength(0);
      isSubmittingRef.current = false;
      debug("contact", "Contact form submitted successfully.");
      setFormStatus("success");
    } catch (error) {
      reportError("contact", "Contact form submission failed", error);
      isSubmittingRef.current = false;
      setFormStatus("error");
    }
  };

  return (
    <section className="contact section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-container">
        <div className="contact-info-block">
          <header className="contact-heading">
            <p className="eyebrow">
              <span className="contact-eyebrow-dot" aria-hidden="true" /> OPEN TO GOOD IDEAS
            </p>
            <h2 id="contact-title">
              Let{`\u2019`}s make
              <br />
              <span>something</span>
              <br />
              matter.
            </h2>
          </header>

          <div className="contact-content">
            <p className="contact-lead">
              Have a project, a collaboration in mind, or just want to talk web? My inbox is open.
            </p>

            <div className="contact-email-card">
              <span className="contact-email-icon" aria-hidden="true">
                <Mail size={18} />
              </span>
              <div className="contact-email-copy">
                <span>DROP ME A LINE</span>
                <a
                  className="contact-email"
                  href={`mailto:${EMAIL_ADDRESS}`}
                  title={`Email Rayyan at ${EMAIL_ADDRESS}`}
                  aria-label={`Email Rayyan at ${EMAIL_ADDRESS}`}
                  onCopy={(e) => {
                    e.preventDefault();
                    e.clipboardData.setData("text/plain", EMAIL_ADDRESS);
                  }}
                >
                  {EMAIL_ADDRESS}
                </a>
              </div>
              <button
                type="button"
                className="copy-email-btn"
                onClick={() => void handleCopyEmail()}
                title={copyStatus === "copied" ? "Email copied" : "Copy email address"}
                aria-label={copyStatus === "copied" ? "Email copied to clipboard" : "Copy email address to clipboard"}
              >
                {copyStatus === "copied" ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
                <span>{copyStatus === "copied" ? "Copied" : copyStatus === "error" ? "Failed" : "Copy"}</span>
              </button>
              <span className="visually-hidden" role="status" aria-live="polite">
                {copyStatus === "copied"
                  ? "Email copied to clipboard."
                  : copyStatus === "error"
                    ? "Could not copy email address."
                    : ""}
              </span>
            </div>

            <div className="contact-response-note">
              <span className="contact-response-mark" aria-hidden="true">
                {`\u21B3`}
              </span>
              <span>Tell me what you have in mind. I{`\u2019`}ll get back to you as soon as I can.</span>
            </div>

            <nav className="contact-links" aria-label="Social profiles and channels">
              <a
                href="https://github.com/Rayyan-ahmed-coder/"
                target="_blank"
                rel="noopener noreferrer"
                title="Go to my Github profile"
                className="social-link contact-link"
              >
                <GitBranch size={16} aria-hidden="true" />
                GitHub
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href={resumeURL}
                target="_blank"
                rel="noopener noreferrer"
                title="View Resume/CV in a new tab"
                className="contact-view-resume contact-link"
              >
                <FileUser size={17} aria-hidden="true" />
                View Resume/CV
              </a>
              <a
                href={resumeURL}
                download={"Rayyan_Ahmed_CV.pdf"}
                title="Download Resume/CV pdf file"
                className="contact-download-resume contact-link"
              >
                <Download size={16} />
                Download Resume/CV
              </a>
            </nav>
          </div>
        </div>

        <div className="contact-form-block" data-reveal>
          <div className="contact-form-heading">
            <span className="contact-form-kicker">YOUR NEXT BIG THING</span>
            <h3>Start a conversation.</h3>
            <p>A few details are all I need to get back to you.</p>
          </div>
          <form onSubmit={handleFormSubmit} className="interactive-contact-form">
            <div className="contact-honeypot" aria-hidden="true">
              <label htmlFor="user-website">Website</label>
              <input type="text" id="user-website" name="website" tabIndex={-1} autoComplete="new-password" />
            </div>

            <div className="form-group-row">
              <div className="form-input-wrapper">
                <label htmlFor="user-name">
                  <span className="form-label-icon">
                    <CircleUser size={20} />
                  </span>
                  Name
                </label>
                <input
                  type="text"
                  id="user-name"
                  name="name"
                  maxLength={100}
                  required
                  placeholder="Your full name"
                  autoComplete="name"
                  autoCapitalize="words"
                  disabled={formStatus === "submitting"}
                />
              </div>
              <div className="form-input-wrapper">
                <label htmlFor="user-email">
                  <span className="form-label-icon">
                    <AtSign size={20} />
                  </span>
                  Email
                </label>
                <input
                  type="email"
                  id="user-email"
                  name="email"
                  maxLength={254}
                  required
                  placeholder="your@email.com"
                  autoComplete="email"
                  autoCapitalize="none"
                  disabled={formStatus === "submitting"}
                />
              </div>
            </div>

            <div className="form-input-wrapper">
              <div className="textarea-label-row">
                <label htmlFor="user-message">
                  <span className="form-label-icon">
                    <MessageSquareText size={20} />
                  </span>
                  Message
                </label>
                <span
                  id="user-message-counter"
                  className={`char-counter ${messageLength > 400 ? (messageLength >= 500 ? "limit-reached" : "limit-near") : ""}`}
                >
                  ({messageLength} / 500)
                </span>
              </div>
              <textarea
                id="user-message"
                name="message"
                spellCheck="true"
                rows={5}
                maxLength={500}
                required
                aria-describedby="user-message-counter"
                placeholder="Tell me about your amazing project idea..."
                autoCapitalize="sentences"
                onChange={(e) => setMessageLength(e.target.value.length)}
                disabled={formStatus === "submitting"}
              />
            </div>

            <button
              type="submit"
              className={`submit-form-btn ${formStatus === "submitting" ? "loading-state" : ""}`}
              title={formStatus === "submitting" ? "Submitting message" : "Submit message"}
              disabled={formStatus === "submitting"}
              aria-busy={formStatus === "submitting"}
            >
              {formStatus === "submitting" ? "Sending message…" : "Send my message"}
              {formStatus === "submitting" ? (
                <span className="submit-spinner" aria-hidden="true" />
              ) : (
                <Send size={16} aria-hidden="true" />
              )}
            </button>

            {formStatus === "success" && (
              <p className="form-alert alert-success" role="status">
                Thanks. Your message is on its way.
              </p>
            )}
            {formStatus === "email" && (
              <p className="form-alert alert-success" role="status">
                Your email app should open with a draft. If it didn{`\u2019`}t, use the email link on the left.
              </p>
            )}
            {formStatus === "error" && (
              <p className="form-alert alert-error" role="alert">
                Your message couldn{`\u2019`}t be sent. Please try again or email me directly.
              </p>
            )}
          </form>
          <div className="contact-form-footnote">
            <ArrowDownRight size={15} aria-hidden="true" />
            No spam, just a reply about your idea.
          </div>
        </div>
      </div>
    </section>
  );
}
