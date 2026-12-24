import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arjun Boarding Secondary School | Tamghas, Gulmi",
  description:
    "Arjun Boarding Higher Secondary School is a premier educational institution in Tamghas, Gulmi, Nepal. Established in 1984, we offer quality NEB-affiliated Science and Management programs designed to nurture academic excellence, critical thinking, and strong moral values. Supported by experienced faculty, modern learning facilities, and a vibrant range of extracurricular and sports activities, we prepare students to excel in higher studies and build successful careers in an ever-changing world.",
  keywords: [
    "Arjun Boarding School",
    "Schools in Tamghas",
    "Gulmi Schools",
    "NEB Science Gulmi",
    "NEB Management Gulmi",
  ],
  openGraph: {
    title: "Arjun Boarding Secondary School",
    description:
      "Nurturing future leaders through academic excellence and values since 1984 in Tamghas, Gulmi.",
    url: "https://arjunboarding.edu.np/",
    siteName: "Arjun Boarding School",
    images: [
      {
        url: "/schoolBuilding.png",
        width: 1200,
        height: 630,
        alt: "Arjun Boarding Secondary School Building",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
