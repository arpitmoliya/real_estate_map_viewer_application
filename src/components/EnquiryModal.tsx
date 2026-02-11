"use client";

import { useMemo, useState } from "react";

import type { Property } from "@/lib/property";
import styles from "./enquiryModal.module.css";

type Props = {
  open: boolean;
  property: Property | null;
  onClose: () => void;
};

export function EnquiryModal({ open, property, onClose }: Props) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const defaultMessage = useMemo(() => {
    if (!property) return "";
    return `Hi, I'm interested in "${property.title}" in ${property.locality}, ${property.city}. Please share more details.`;
  }, [property]);

  if (!open || !property) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(null);
    setSubmitting(true);

    try {
      if (!property) throw new Error("Missing property");

      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          propertyId: property.id,
          name,
          mobile,
          email,
          message: message || defaultMessage,
        }),
      });

      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(payload?.error || "Failed to submit enquiry");
      }

      setSubmitted(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setSubmitting(false);
    }
  }

  function handleClose() {
    onClose();
    // reset state for next open
    setSubmitted(false);
    setSubmitError(null);
    setSubmitting(false);
    setName("");
    setMobile("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true">
      <button
        type="button"
        className={styles.scrim}
        aria-label="Close enquiry"
        onClick={handleClose}
      />

      <div className={styles.modal} aria-label="Send enquiry">
        <div className={styles.top}>
          <div>
            <div className={styles.kicker}>Send Enquiry</div>
            <div className={styles.title}>{property.title}</div>
          </div>
          <button type="button" className={styles.close} onClick={handleClose}>
            Close
          </button>
        </div>

        {submitted ? (
          <div className={styles.success}>
            <div className={styles.successTitle}>Enquiry submitted</div>
            <div className={styles.successSub}>
              Thanks! We received your enquiry (mock saved).
            </div>
            <button
              type="button"
              className={styles.primary}
              onClick={handleClose}
            >
              Done
            </button>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.field}>
              <span className={styles.label}>Name</span>
              <input
                className={styles.input}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>Mobile</span>
              <input
                className={styles.input}
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>Email</span>
              <input
                className={styles.input}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>Message</span>
              <textarea
                className={styles.textarea}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={defaultMessage}
              />
            </label>

            {submitError ? (
              <div className={styles.error}>{submitError}</div>
            ) : null}

            <button
              type="submit"
              className={styles.primary}
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

