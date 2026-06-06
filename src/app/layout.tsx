import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'AI Navigator | Discover Cutting-Edge AI Tools',
  description: 'Explore the most innovative AI tools across various categories. Your go-to directory for generative AI, development, automation, and more. Find the perfect AI solution for your needs.',
  keywords: ["AI tools, artificial intelligence, AI directory, generative AI, AI development, AI automation, machine learning tools, AI solutions, new AI tools"],
  openGraph: {
    "title": "AI Navigator | Discover Cutting-Edge AI Tools",
    "description": "Explore the most innovative AI tools across various categories. Your go-to directory for generative AI, development, automation, and more. Find the perfect AI solution for your needs.",
    "url": "https://ainavigator.com",
    "siteName": "AI Navigator",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/artificial-intelligence-enabling-computers-replicate-human-brain-functioning-machine-learning-algorithms-used-computational-operations-based-data-pattern-recognition-3d-render-animation_482257-66074.jpg",
        "alt": "AI tools dashboard"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "AI Navigator | Discover Cutting-Edge AI Tools",
    "description": "Explore the most innovative AI tools across various categories. Your go-to directory for generative AI, development, automation, and more. Find the perfect AI solution for your needs.",
    "images": [
      "http://img.b2bpic.net/free-photo/artificial-intelligence-enabling-computers-replicate-human-brain-functioning-machine-learning-algorithms-used-computational-operations-based-data-pattern-recognition-3d-render-animation_482257-66074.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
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
        <body className={`${publicSans.variable} ${inter.variable} antialiased`}>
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
