import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimatedBackground from "@/components/AnimatedBackground";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: {
    default: "Envision at UTD | Building Tomorrow's Innovators",
    template: "%s | Envision UTD",
  },
  description:
    "Envision at UTD is a student organization at the University of Texas at Dallas focused on data visualization, analytics, and building the next generation of tech leaders.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Envision at UTD | Building Tomorrow's Innovators",
    description:
      "A student organization at UT Dallas focused on data visualization, analytics, and building the next generation of tech leaders.",
    url: "https://envisionutd.org",
    siteName: "Envision at UTD",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Syne:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-envision-dark text-envision-light antialiased font-body">
        <AnimatedBackground />
        <Navbar />
        <PageTransition>
          <main className="relative z-10">{children}</main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
