import AnnouncementBar from "@/components/AnnouncementBar/AnnouncementBar";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import ScrollProgressBar from "@/components/Motion/ScrollProgressBar";
import Preloader from "@/components/Motion/Preloader";
import "./globals.css";

export const metadata = {
  title: "VYRO | Modern Men's Clothing & Streetwear",
  description:
    "Shop VYRO men's heavyweight oversized tees, 420 GSM hoodies, oxford shirts, jackets, cargo denim, and monochrome co-ord sets.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Preloader />
        <ScrollProgressBar />
        <AnnouncementBar />
        <Header />
        <main className="vyro-main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
