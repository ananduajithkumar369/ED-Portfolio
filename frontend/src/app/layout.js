import { Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/context/PortfolioContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "Anandu Ajithkumar — Python Developer & Digital Marketer",
  description:
    "Portfolio of Anandu Ajithkumar: Python, Django, React.js development, digital marketing campaigns, Meta Ads, and video editing.",
  keywords: [
    "Anandu Ajithkumar",
    "Video Editor Portfolio",
    "Creative Editor",
    "Full Stack Developer",
    "Django React Developer",
    "Social Media Management",
    "Kerala Video Editor",
  ],
  authors: [{ name: "Anandu Ajithkumar" }],
  openGraph: {
    title: "Anandu Ajithkumar — Video Editor & Full-Stack Developer",
    description:
      "Commercial video editing, social media strategy, and full-stack web engineering.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anandu Ajithkumar — Video Editor & Developer",
    description:
      "Commercial video editing, social media strategy, and full-stack web engineering.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${poppins.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="font-sans min-h-screen flex flex-col justify-between overflow-x-hidden bg-[#FAFAFA] text-zinc-900 antialiased selection:bg-blue-100 selection:text-blue-900"
      >
        <PortfolioProvider>
          <Navbar />

          <main className="w-full flex-grow pt-28 pb-20 flex flex-col">
            {children}
          </main>

          <Footer />
        </PortfolioProvider>
      </body>
    </html>
  );
}
