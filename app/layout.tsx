import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Model Sposi",
  description: "Eleganza e professionalità per il tuo giorno speciale",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className={`${cormorant.variable} ${dmSans.variable}`}>
        <div className="sticky top-0 z-50 bg-ivory">
          <Navbar />
        </div>
      
        <main className="px-6 md:px-12 lg:px-20">
          {children}
        </main>

        <Footer />
        
      </body>
    </html>
  );
}
