// Keep these lists and limits in sync with gk-backend/src/inquiry.ts.
export const audiences = ["College student", "Small industry / business"] as const;
export const domains = [
  "AI & Machine Learning",
  "Web Application",
  "Mobile Application",
  "Data Dashboard",
  "Other / Exploring",
] as const;
export const categories = [
  "Student Project Mentoring",
  "Documentation & PPT Guidance",
  "Small Business Software",
  "AI, ML & Deep Learning",
  "Web & App Development",
] as const;

export type InquiryValues = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  audience: string;
  domain: string;
  category: string;
  description: string;
};

export type SubmitResult = { ok: true } | { ok: false; message: string };

const requestTimeoutMs = 15_000;

function resolveEndpoint(): string {
  const configured = process.env.NEXT_PUBLIC_CONTACT_API_URL?.trim() ||
    (process.env.NODE_ENV === "development" ? "http://127.0.0.1:4000/api/inquiries" : "");
  if (!configured) return "";

  try {
    const url = new URL(configured);
    const isLocal = ["localhost", "127.0.0.1"].includes(url.hostname);
    if (url.protocol === "https:" || (url.protocol === "http:" && isLocal)) return url.href;
  } catch {}
  return "";
}

// Empty when the API is not configured or is not HTTPS (plain HTTP is allowed only for localhost).
export const contactApiUrl = resolveEndpoint();

export async function submitInquiry(values: InquiryValues): Promise<SubmitResult> {
  if (!contactApiUrl) return { ok: false, message: "Project inquiries are temporarily unavailable." };

  try {
    const response = await fetch(contactApiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
      credentials: "omit",
      cache: "no-store",
      signal: AbortSignal.timeout(requestTimeoutMs),
    });

    if (response.status === 201) {
      const result: unknown = await response.json().catch(() => null);
      if (result && typeof result === "object" && "ok" in result && result.ok === true) return { ok: true };
    }
    if (response.status === 400 || response.status === 413) {
      return { ok: false, message: "Please check your details and try again." };
    }
    if (response.status === 429) {
      return { ok: false, message: "Too many attempts. Please try again later." };
    }
    return { ok: false, message: "Your inquiry could not be saved. Please try again later." };
  } catch {
    return { ok: false, message: "Could not connect to the contact service. Please try again later." };
  }
}
