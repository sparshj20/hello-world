import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Sparsh Jain",
  description: "Personal portfolio of Sparsh Jain, Lead Product Manager.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="max-w-5xl mx-auto px-6 pt-8 md:pt-20 lg:pt-28 flex flex-col md:flex-row">
          <aside className="md:w-[200px] md:shrink-0">
            <div className="relative z-10 lg:sticky lg:top-20 md:pt-[5.75rem]">
              <p className="site-name md:hidden">Sparsh Jain</p>
              <Nav />
            </div>
          </aside>
          <div className="flex-auto min-w-0 mt-10 md:mt-0">
            <header>
              <p className="site-name hidden md:block">Sparsh Jain</p>
            </header>
            <main className="pt-4 md:pt-8">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
