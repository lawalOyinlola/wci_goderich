import type { Metadata } from "next";
import { Outfit, Lora, Great_Vibes } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/layouts/navbar";
import { Footer } from "@/components/layouts/footer";
import { Toaster } from "@/components/ui/sonner";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { cn } from "@/lib/utils";
import {
  buildRootMetadata,
  getOrganizationJsonLd,
  getWebSiteJsonLd,
} from "@/lib/seo";
import "@/lib/utils/console"; // Suppress console in production
import "./globals.css";

const fontLora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
  preload: true,
});

const fontGreatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
  preload: false, // Less critical, can load later
});

const fontOutfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = buildRootMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getOrganizationJsonLd()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getWebSiteJsonLd()),
          }}
        />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-outfit antialiased overflow-x-hidden",
          fontLora.variable,
          fontGreatVibes.variable,
          fontOutfit.variable
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScrollProvider>
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
            <Toaster
              richColors
              // Keep toasts above the fixed countdown ribbon on the home page.
              offset={{ bottom: "calc(var(--countdown-ribbon-space, 0px) + 24px)" }}
              mobileOffset={{
                bottom: "calc(var(--countdown-ribbon-space, 0px) + 16px)",
              }}
            />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
