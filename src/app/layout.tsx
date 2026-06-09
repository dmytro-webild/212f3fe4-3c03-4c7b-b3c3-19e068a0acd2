import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'Titanium Shark Gym | Elite Fitness Redefined',
  description: 'Experience luxury training, cutting-edge equipment, and an exclusive community at Titanium Shark Gym. Achieve peak performance with world-class coaches and personalized programs.',
  keywords: ["luxury gym, elite fitness, premium gym, personalized coaching, high-end gym, exclusive fitness, personal trainer, gym membership, workout, health, wellness"],
  openGraph: {
    "title": "Titanium Shark Gym | Elite Fitness Redefined",
    "description": "Experience luxury training, cutting-edge equipment, and an exclusive community at Titanium Shark Gym. Achieve peak performance with world-class coaches and personalized programs.",
    "url": "https://www.titaniumsharkgym.com",
    "siteName": "Titanium Shark Gym",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/modern-urban-gym_23-2151917987.jpg",
        "alt": "Luxurious gym interior of Titanium Shark Gym"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Titanium Shark Gym | Elite Fitness Redefined",
    "description": "Experience luxury training, cutting-edge equipment, and an exclusive community at Titanium Shark Gym. Achieve peak performance with world-class coaches and personalized programs.",
    "images": [
      "http://img.b2bpic.net/free-photo/modern-urban-gym_23-2151917987.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
