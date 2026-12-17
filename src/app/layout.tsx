import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fontDisplay = Syne({ weight: ["700", "800"], variable: "--font-syne", subsets: ["latin"] });
const fontSans = Plus_Jakarta_Sans({ weight: ["400", "500", "600"], variable: "--font-jakarta", subsets: ["latin"] });
const fontMono = JetBrains_Mono({ weight: ["400", "500", "600"], variable: "--font-jetbrains", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "TurboGrab — Download workstation for Windows",
  description:
    "Open-source, local-first Windows download accelerator, stream manager & personal archive workstation. Sixteen parallel threads, 4K stream capture, loopback browser bridge. Free, MIT licensed, zero telemetry.",
  metadataBase: new URL("https://turbograb.dev"),
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo.png", type: "image/png", sizes: "256x256" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "TurboGrab — Download workstation for Windows",
    description:
      "Sixteen parallel threads. One intake. A local-first download accelerator and archive workstation for Windows 10 and 11.",
    type: "website",
    siteName: "TurboGrab",
    images: [{ url: "/logo.png", width: 256, height: 256, alt: "TurboGrab logo" }],
  },
  twitter: {
    card: "summary",
    title: "TurboGrab — Download workstation for Windows",
    description:
      "Sixteen parallel threads. One intake. A local-first download accelerator and archive workstation for Windows 10 and 11.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--color-carbon)] text-[var(--color-paper)] antialiased">
        {children}
      </body>
    </html>
  );
}
