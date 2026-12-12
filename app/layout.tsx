import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hứa Viết Thái — Software Engineering Portfolio",
  description:
    "Personal portfolio of Hứa Viết Thái, a software engineering student exploring full-stack development and applied NLP.",
  applicationName: "Hứa Viết Thái Portfolio",
  keywords: [
    "Hứa Viết Thái",
    "Software Engineering",
    "Full-stack Developer",
    "Applied NLP",
    "Next.js",
    "NestJS",
    "Verisem",
  ],
  openGraph: {
    title: "Hứa Viết Thái — Portfolio",
    description: "Engineering ideas. Building what matters.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
