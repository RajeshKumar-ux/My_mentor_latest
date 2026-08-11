import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://mymentor.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MyMentor — India's First Career Operating System",
    template: "%s | MyMentor",
  },
  description:
    "MyMentor is your lifelong career companion — discover the right career, build industry-ready skills, complete real-world projects, connect with mentors, and measure your Career Readiness Index. Not an LMS. Not a coaching institute. A complete Career Operating System.",
  keywords: [
    "MyMentor",
    "Career Operating System",
    "Career Readiness Index",
    "Career Roadmap",
    "SkillHub",
    "Career Graph",
    "Mentorship India",
    "Career Guidance",
  ],
  authors: [{ name: "MyMentor" }],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "MyMentor",
    title: "MyMentor — India's First Career Operating System",
    description:
      "From confusion to career success — discover, learn, build projects, and grow with MyMentor, your lifelong career companion.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "MyMentor — Career Operating System" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MyMentor — India's First Career Operating System",
    description:
      "From confusion to career success — discover, learn, build projects, and grow with MyMentor, your lifelong career companion.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MyMentor",
  url: siteUrl,
  description:
    "India's first Career Operating System helping students and professionals move from confusion to career success.",
  sameAs: [],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg font-sans text-body">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-heading focus:shadow-soft-md"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
