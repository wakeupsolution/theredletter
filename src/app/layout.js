import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingIcon from "@/components/FloatingIcon";
import Preloader from "@/components/Preloader";

export const metadata = {
  title: "The Red Letter Club | Art, Letters & Stories",
  description:
    "A little world in every envelope. Art and stories, made by hand and sent to your door.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#FBF6EE] text-[#2E2022]">

        <Preloader />

        <Header />

        <main>
          {children}
        </main>

        <FloatingIcon />

        <Footer />

      </body>
    </html>
  );
}