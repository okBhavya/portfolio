import type { Metadata, Viewport } from "next";
import { Caveat, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { profileConfig, SITE_URL } from "@/data/profile";
import { ThemeProvider } from "@/components/ThemeProvider";
import { TargetCursor } from "@/components/TargetCursor";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-hand",
  display: "swap",
  preload: false,
});

const sharedDescription =
  "BITS Pilani CS '27 targeting Product & GTM Intern roles. Scoped 17+ hospital workflows, led retention on a ₹12 Cr+ campus app, and analyzed 42.4M user events.";

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('bhavya-desk-theme');if(t==='night'||t==='day'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profileConfig.name} | Product & GTM Portfolio`,
    template: `%s | ${profileConfig.name}`,
  },
  description: sharedDescription,
  authors: [{ name: profileConfig.name, url: SITE_URL }],
  creator: profileConfig.name,
  alternates: {
    canonical: SITE_URL,
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: `${profileConfig.name} | bhavya.me`,
    title: `${profileConfig.name} | Product & GTM Portfolio`,
    description: sharedDescription,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${profileConfig.name} Product and GTM Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileConfig.name} | Product & GTM Portfolio`,
    description: sharedDescription,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-dvh antialiased selection:bg-[var(--accent-green-soft)] selection:text-[var(--ink-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:border focus:border-[var(--border-ink)] focus:bg-[var(--bg-surface)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--ink-primary)]"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <TargetCursor />
          {children}
        </ThemeProvider>
        {(process.env.VERCEL === "1" ||
          Boolean(process.env.NEXT_PUBLIC_VERCEL_ENV)) && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
