"use client";

import { FormEvent, useState } from "react";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  audience: string;
  domain: string;
  category: string;
  description: string;
};

const initialValues: FormValues = { name: "", email: "", phone: "", organization: "", audience: "", domain: "", category: "", description: "" };

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [status, setStatus] = useState("");

  function update(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (status) setStatus("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setStatus("Your inquiry details are valid. This demonstration form does not send them yet; an official submission channel must be connected first.");
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate={false}>
      <div className="form-grid">
        <label>Name <span aria-hidden="true">*</span>
          <input name="name" autoComplete="name" placeholder="Your full name" required minLength={2} value={values.name} onChange={(e) => update("name", e.target.value)} />
        </label>
        <label>Email Address <span aria-hidden="true">*</span>
          <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required value={values.email} onChange={(e) => update("email", e.target.value)} />
        </label>
        <label>Phone Number <span aria-hidden="true">*</span>
          <input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Your phone number" required pattern="[0-9+() .-]{7,20}" title="Enter a valid phone number (7–20 characters)." value={values.phone} onChange={(e) => update("phone", e.target.value)} />
        </label>
        <label>College / Organization <span aria-hidden="true">*</span>
          <input name="organization" placeholder="Your college or business name" required value={values.organization} onChange={(e) => update("organization", e.target.value)} />
        </label>
        <label>I am a <span aria-hidden="true">*</span>
          <select name="audience" required value={values.audience} onChange={(e) => update("audience", e.target.value)}>
            <option value="" disabled>Select one</option>
            <option>College student</option>
            <option>Small industry / business</option>
          </select>
        </label>
        <label>Project Domain <span aria-hidden="true">*</span>
          <select name="domain" required value={values.domain} onChange={(e) => update("domain", e.target.value)}>
            <option value="" disabled>Select a domain</option>
            <option>AI & Machine Learning</option>
            <option>Web Application</option>
            <option>Mobile Application</option>
            <option>Data Dashboard</option>
            <option>Other / Exploring</option>
          </select>
        </label>
        <label className="form-wide">Service Category <span aria-hidden="true">*</span>
          <select name="category" required value={values.category} onChange={(e) => update("category", e.target.value)}>
            <option value="" disabled>Select a service</option>
            <option>Student Project Mentoring</option>
            <option>Documentation & PPT Guidance</option>
            <option>Small Business Software</option>
            <option>AI, ML & Deep Learning</option>
            <option>Web & App Development</option>
          </select>
        </label>
        <label className="form-wide">Project Description <span aria-hidden="true">*</span>
          <textarea name="description" rows={5} placeholder="Tell us your idea, project stage or business challenge" required minLength={10} value={values.description} onChange={(e) => update("description", e.target.value)} />
        </label>
      </div>
      <div className="form-bottom">
        <button className="button" type="submit">Submit Inquiry</button>
        <p>Fields marked * are required.</p>
      </div>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  );
}
