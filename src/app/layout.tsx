import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Haritha Bandara — Portfolio",
    template: "%s | Haritha Bandara",
  },
  description:
    "Personal portfolio of Haritha Bandara — Computer Engineering undergraduate, WSO2 intern, musician, and dog lover.",
  keywords: [
    "Haritha Bandara",
    "portfolio",
    "computer engineering",
    "software developer",
    "WSO2",
    "Sri Lanka",
  ],
  authors: [{ name: "Haritha Bandara" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://haritha037.github.io",
    siteName: "Haritha Bandara",
    title: "Haritha Bandara — Portfolio",
    description:
      "Computer Engineering undergraduate, WSO2 intern, musician, and dog lover.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Haritha Bandara — Portfolio",
    description:
      "Computer Engineering undergraduate, WSO2 intern, musician, and dog lover.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
