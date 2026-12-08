"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { personalConfig } from "@/config/config";
import SectionHeading from "./SectionHeading";
import FadeInUp from "./animations/FadeInUp";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiCopy,
  FiCheck,
  FiSend,
  FiAlertCircle,
  FiCheckCircle,
  FiX,
} from "react-icons/fi";
import { RiTwitterXLine } from "react-icons/ri";

const iconMap: Record<string, React.ReactNode> = {
  FiGithub: <FiGithub />,
  FiLinkedin: <FiLinkedin />,
  RiTwitterXLine: <RiTwitterXLine />,
};

interface ToastState {
  type: "success" | "error";
  title: string;
  description: string;
}

const emptySubscribe = () => () => {};

export default function Contact() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const openMailtoFallback = (
    cleanName: string,
    cleanEmail: string,
    cleanSubject: string,
    cleanMessage: string
  ) => {
    const body = [
      `From: ${cleanName} (${cleanEmail})`,
      "",
      cleanMessage,
    ].join("\n");

    const mailtoUrl = `mailto:${personalConfig.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(body)}`;

    const anchor = document.createElement("a");
    anchor.href = mailtoUrl;
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;

    const cleanName = senderName.trim() || "Portfolio Visitor";
    const cleanEmail = senderEmail.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();

    if (!web3FormsKey) {
      openMailtoFallback(cleanName, cleanEmail, cleanSubject, cleanMessage);
      setToast({
        type: "success",
        title: "Opening your email app",
        description:
          "Add NEXT_PUBLIC_WEB3FORMS_KEY in .env.local to send messages automatically in the background.",
      });
      return;
    }

    setIsSending(true);
    setToast(null);

    try {
      const formData = new FormData();
      formData.append("access_key", web3FormsKey);
      formData.append("name", cleanName);
      formData.append("email", cleanEmail);
      formData.append("subject", cleanSubject);
      formData.append("message", cleanMessage);
      formData.append("from_name", `${cleanName} (Portfolio)`);
      formData.append("replyto", cleanEmail);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data?.success) {
        throw new Error(data?.message || "Could not send message.");
      }

      setSenderName("");
      setSenderEmail("");
      setSubject("");
      setMessage("");
      setToast({
        type: "success",
        title: "Email sent",
        description: `Your message was delivered to ${personalConfig.email}.`,
      });
    } catch (err) {
      const errorMessage =
        err instanceof Error && err.message
          ? err.message
          : "Unable to send right now. Please try again or email directly.";
      setToast({
        type: "error",
        title: "Message not sent",
        description: errorMessage,
      });
    } finally {
      setIsSending(false);
    }
  };

  const toastPortal = (
    <AnimatePresence>
      {toast && (
        <motion.div
          className={`toast-notification ${toast.type}`}
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          role="status"
          aria-live="polite"
        >
          <div className="toast-icon">
            {toast.type === "success" ? <FiCheckCircle /> : <FiAlertCircle />}
          </div>
          <div className="toast-content">
            <strong>{toast.title}</strong>
            <p>{toast.description}</p>
          </div>
          <button
            type="button"
            className="toast-close"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
          >
            <FiX />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Get In Touch"
          subtitle="Have a question, a role in mind, or want to chat about a project? Drop me a note."
        />

        <div className="contact-grid">
          <FadeInUp delay={0.1}>
            <div className="contact-info">
              <h3>
                Let&apos;s <span className="gradient-text">talk</span>
              </h3>
              <p>
                I&apos;m always open to chatting about full-stack engineering
                roles, architecture ideas, or side projects. Feel free to email,
                call, or send a quick message here.
              </p>

              <div className="contact-items">
                <div className="contact-item" id="contact-email">
                  <a
                    href={`mailto:${personalConfig.email}`}
                    className="contact-item-main"
                  >
                    <div className="contact-item-icon">
                      <FiMail />
                    </div>
                    <div className="contact-item-text">
                      <span className="contact-item-label">Email</span>
                      <span className="contact-item-value">
                        {personalConfig.email}
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    className={`contact-copy-btn ${
                      copiedField === "email" ? "copied" : ""
                    }`}
                    onClick={() => handleCopy(personalConfig.email, "email")}
                    aria-label="Copy email address"
                  >
                    {copiedField === "email" ? <FiCheck /> : <FiCopy />}
                    {copiedField === "email" ? "Copied" : "Copy"}
                  </button>
                </div>

                <div className="contact-item" id="contact-phone">
                  <a
                    href={`tel:${personalConfig.phone.replace(/\s/g, "")}`}
                    className="contact-item-main"
                  >
                    <div className="contact-item-icon">
                      <FiPhone />
                    </div>
                    <div className="contact-item-text">
                      <span className="contact-item-label">Phone</span>
                      <span className="contact-item-value">
                        {personalConfig.phone}
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    className={`contact-copy-btn ${
                      copiedField === "phone" ? "copied" : ""
                    }`}
                    onClick={() => handleCopy(personalConfig.phone, "phone")}
                    aria-label="Copy phone number"
                  >
                    {copiedField === "phone" ? <FiCheck /> : <FiCopy />}
                    {copiedField === "phone" ? "Copied" : "Copy"}
                  </button>
                </div>

                <div className="contact-item">
                  <div className="contact-item-main">
                    <div className="contact-item-icon">
                      <FiMapPin />
                    </div>
                    <div className="contact-item-text">
                      <span className="contact-item-label">Location</span>
                      <span className="contact-item-value">
                        {personalConfig.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeInUp>

          <FadeInUp delay={0.2}>
            <div className="contact-card-right">
              <div className="contact-card-header">
                <h3>Send a quick message</h3>
                <span className="pill contact-to-pill">
                  To: {personalConfig.email}
                </span>
              </div>

              <form className="contact-form" onSubmit={handleSendEmail}>
                <div className="contact-form-row">
                  <div className="contact-field">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      className="contact-input"
                      placeholder="Jane Doe"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                    />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-sender-email">Your Email</label>
                    <input
                      id="contact-sender-email"
                      type="email"
                      required
                      className="contact-input"
                      placeholder="jane@example.com"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    className="contact-input"
                    placeholder="Full-stack role or project question"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    className="contact-input"
                    placeholder="Tell me about your team, role, or project..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSending}
                >
                  <FiSend />
                  {isSending ? "Sending..." : "Send Message"}
                </button>
              </form>

              <div className="contact-socials-bar">
                <span
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "var(--text-xs)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  Find me online
                </span>
                <div className="social-links">
                  {personalConfig.socials.map((social) => (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                      aria-label={social.platform}
                      id={`social-${social.platform.toLowerCase()}`}
                    >
                      {iconMap[social.icon] || <FiGithub />}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </FadeInUp>
        </div>
      </div>

      {isClient ? createPortal(toastPortal, document.body) : null}
    </section>
  );
}
