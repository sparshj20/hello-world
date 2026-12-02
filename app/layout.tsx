import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Sparsh Jain",
  description: "Personal portfolio of Sparsh Jain, Lead Product Manager.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="max-w-3xl mx-auto px-6 min-h-screen">
        <header className="pt-8 pb-2">
          <p className="site-name">Sparsh Jain</p>
        </header>
        <main className="pt-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
