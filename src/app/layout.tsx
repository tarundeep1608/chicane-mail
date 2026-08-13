import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Chicane Mail — Internal Communications",
    template: "%s | Chicane Mail",
  },
  description:
    "Internal email client for Chicane — a cutting-edge sim racing hardware startup specializing in belt-driven force feedback racing wheels, low-level programming, and real-time physics telemetry.",
  keywords: [
    "email client",
    "chicane",
    "sim racing",
    "force feedback",
    "internal communications",
  ],
  authors: [{ name: "Chicane Engineering Team" }],
  robots: "noindex, nofollow", // Internal tool
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <main id="app-root">{children}</main>
      </body>
    </html>
  );
}
