"use client";

import { useState, type FormEvent } from "react";
import { audiences, categories, contactApiUrl, domains, submitInquiry, type InquiryValues } from "./contactApi";

const initialValues: InquiryValues = { name: "", email: "", phone: "", organization: "", audience: "", domain: "", category: "", description: "" };

type SubmissionStatus = { kind: "success" | "error"; message: string } | null;

export default function ContactForm() {
  const [values, setValues] = useState<InquiryValues>(initialValues);
  const [status, setStatus] = useState<SubmissionStatus>(null);
  const [submitting, setSubmitting] = useState(false);

  function update(field: keyof InquiryValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (status) setStatus(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || !contactApiUrl || submitting) return;

    setStatus(null);
    setSubmitting(true);
    const result = await submitInquiry(values);
    setSubmitting(false);

    if (result.ok) {
      setValues(initialValues);
      setStatus({ kind: "success", message: "Your inquiry was submitted. GK Innovexa can now review your project details." });
    } else {
      setStatus({ kind: "error", message: result.message });
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-busy={submitting}>
      <div className="form-grid">
        <label><span className="field-label">Name <span className="field-required" aria-hidden="true">*</span></span>
          <input name="name" autoComplete="name" placeholder="Your full name" required minLength={2} maxLength={100} value={values.name} onChange={(e) => update("name", e.target.value)} />
        </label>
        <label><span className="field-label">Email Address <span className="field-required" aria-hidden="true">*</span></span>
          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} value={values.email} onChange={(e) => update("email", e.target.value)} />
        </label>
        <label><span className="field-label">Phone Number <span className="field-required" aria-hidden="true">*</span></span>
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Your phone number" required pattern="[0-9+\(\) .\-]{7,20}" title="Enter a valid phone number (7–20 characters)." maxLength={20} value={values.phone} onChange={(e) => update("phone", e.target.value)} />
        </label>
        <label><span className="field-label">College / Organization <span className="field-required" aria-hidden="true">*</span></span>
          <input name="organization" placeholder="Your college or business name" required minLength={2} maxLength={160} value={values.organization} onChange={(e) => update("organization", e.target.value)} />
        </label>
        <label><span className="field-label">I am a <span className="field-required" aria-hidden="true">*</span></span>
          <select name="audience" required value={values.audience} onChange={(e) => update("audience", e.target.value)}>
            <option value="" disabled>Select one</option>
            {audiences.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label><span className="field-label">Project Domain <span className="field-required" aria-hidden="true">*</span></span>
          <select name="domain" required value={values.domain} onChange={(e) => update("domain", e.target.value)}>
            <option value="" disabled>Select a domain</option>
            {domains.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label className="form-wide"><span className="field-label">Service Category <span className="field-required" aria-hidden="true">*</span></span>
          <select name="category" required value={values.category} onChange={(e) => update("category", e.target.value)}>
            <option value="" disabled>Select a service</option>
            {categories.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label className="form-wide"><span className="field-label">Project Description <span className="field-required" aria-hidden="true">*</span></span>
          <textarea name="description" rows={5} placeholder="Tell us your idea, project stage or business challenge" required minLength={10} maxLength={3000} value={values.description} onChange={(e) => update("description", e.target.value)} />
        </label>
      </div>
      <div className="form-bottom">
        <button className="button" type="submit" disabled={submitting || !contactApiUrl}>{submitting ? "Submitting…" : "Submit Inquiry"}</button>
        <p>Fields marked * are required.</p>
      </div>
      {status && <p className="form-status" data-kind={status.kind} role={status.kind === "error" ? "alert" : "status"}>{status.message}</p>}
      <p className="form-disclosure">{contactApiUrl
        ? "Your details are saved for GK Innovexa to review and respond to your inquiry."
        : "Project inquiries are temporarily unavailable. Please check back soon."}</p>
    </form>
  );
}
