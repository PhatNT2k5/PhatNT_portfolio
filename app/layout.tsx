import type { Metadata } from "next"
import { ThemeProvider } from "@/lib/theme-context"
import "./globals.css"

const siteDescription =
  "Portfolio of Nguyễn Thành Phát, an Applied AI Engineer focused on computer vision, OCR, LLM automation, MLOps, and full-stack AI product development."

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "")

const themeBootstrapScript = `
(() => {
  try {
    const theme = window.localStorage.getItem("phat-portfolio-theme");
    if (theme !== "windows" && theme !== "macos") return;
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.themePending = "true";
    window.setTimeout(() => {
      delete document.documentElement.dataset.themePending;
    }, 1500);
  } catch {}
})();
`

export const metadata: Metadata = {
  metadataBase: new URL(configuredSiteUrl ?? "http://localhost:3000"),
  title: {
    default: "Nguyễn Thành Phát | Applied AI Engineer",
    template: "%s | Nguyễn Thành Phát",
  },
  description: siteDescription,
  applicationName: "Phat Nguyen Portfolio",
  authors: [{ name: "Nguyễn Thành Phát" }],
  creator: "Nguyễn Thành Phát",
  keywords: [
    "Applied AI Engineer",
    "Computer Vision",
    "OCR",
    "LLM Automation",
    "MLOps",
    "Nguyễn Thành Phát",
  ],
  alternates: configuredSiteUrl ? { canonical: "/" } : undefined,
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: configuredSiteUrl || undefined,
    title: "Nguyễn Thành Phát | Applied AI Engineer",
    description: siteDescription,
    siteName: "Phat Nguyen Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nguyễn Thành Phát | Applied AI Engineer",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
      </head>
      <body className="font-mono antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
