import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-devanagari",
});

export const metadata: Metadata = {
  title: {
    default: "Rashtriya Parivartan Party (Akhand Bharat) | राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)",
    template: "%s | Rashtriya Parivartan Party (Akhand Bharat)",
  },
  description:
    "Official digital portal of Rashtriya Parivartan Party (Akhand Bharat) — राष्ट्रीय परिवर्तन पार्टी (अखंड भारत), founded by Shri Anendra Kumar Singh. National HQ: Lucknow; Central Office: Noida.",
  keywords: [
    "Rashtriya Parivartan Party",
    "Akhand Bharat",
    "राष्ट्रीय परिवर्तन पार्टी",
    "रापपा",
    "Shri Anendra Kumar Singh",
    "Indian Political Party",
    "Lucknow",
    "Noida",
  ],
  openGraph: {
    title: "Rashtriya Parivartan Party (Akhand Bharat)",
    description:
      "Rashtra Hit | Jan Hit | Samajik Nyay | Samriddh Bharat — Official National Portal",
    type: "website",
    locale: "en_IN",
    images: ["/images/president-banner.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${devanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
