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

export const metadata = {
  title: "MaximumFlyers - Professional Skydiving Services",
  description: "MaximumFlyers offers premier skydiving experiences, tandem jumps, and professional skydiving training. Take the leap with the best in the sky.",
  keywords: "skydiving, tandem skydiving, parachuting, extreme sports, skydive training, MaximumFlyers",
  author: "MaximumFlyers",
  openGraph: {
    title: "MaximumFlyers - Professional Skydiving Services",
    description: "Experience the thrill of skydiving with MaximumFlyers. Professional instruction, tandem jumps, and unforgettable aerial adventures.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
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
