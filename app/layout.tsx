import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GK Innovexa Technologies | Build. Innovate. Transform.",
  description:
    "GK Innovexa supports college students with domain-based project mentoring, documentation and presentation guidance, and builds practical software for small industries.",
  keywords: [
    "GK Innovexa Technologies",
    "software development",
    "AI and machine learning",
    "deep learning solutions",
    "final-year project mentoring",
    "project documentation and PPT guidance",
    "small business software",
  ],
  openGraph: {
    title: "GK Innovexa Technologies | Build. Innovate. Transform.",
    description:
      "College project mentoring and practical software development for small industries.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
