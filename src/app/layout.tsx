import type { Metadata } from "next";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { JsonLd } from "@/components/JsonLd";
import { practiceSchema } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Women's Health Nurse Practitioner in Colchester, VT | Embrace Women's Healthcare",
    template: "%s | Embrace Women's Healthcare",
  },
  description:
    "Women's health nurse practitioner in Colchester, VT: gynecology and breast exams, menopause and hormone therapy, sexual and vaginal health, medical weight loss, and migraine injections. In-person Thursdays and telehealth across Vermont.",
  keywords: [
    "Women's Health Vermont",
    "Telehealth VT",
    "Hormone Therapy Colchester",
    "Nurse Practitioner Vermont",
    "Embrace Women's Healthcare",
  ],
  authors: [{ name: "Embrace Women's Healthcare" }],
  creator: "Embrace Women's Healthcare",
  openGraph: {
    title: "Women's Health Nurse Practitioner in Colchester, VT | Embrace Women's Healthcare",
    description:
      "Women's health nurse practitioner in Colchester, VT: gynecology and breast exams, menopause and hormone therapy, sexual and vaginal health, weight management, and migraine injections. In-person Thursdays and telehealth across Vermont.",
    type: "website",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "Embrace Women's Healthcare: Empowering Women Through Compassionate, Personalized Care.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/api/og"],
    title: "Women's Health Nurse Practitioner in Colchester, VT | Embrace Women's Healthcare",
    description:
      "Women's health nurse practitioner in Colchester, VT: gynecology and breast exams, menopause and hormone therapy, sexual and vaginal health, weight management, and migraine injections. In-person Thursdays and telehealth across Vermont.",
  },
  metadataBase: new URL(SITE_URL),
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Dancing+Script:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="font-sans antialiased no-scrollbar bg-[#EAE5D9]"
      >
        <JsonLd data={practiceSchema()} />
        <MotionProvider>
          <ScrollProgress />
          <Header />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
