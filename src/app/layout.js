import AnnouncementBar from "@/components/AnnouncementBar/AnnouncementBar";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import "./globals.css";

export const metadata = {
  title: "VYRO India | Official Sportswear, Sneakers & Apparel Store",
  description:
    "Shop the latest VYRO running shoes, sneakers, motorsport gear, training apparel, and accessories.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <AnnouncementBar />
        <Header />
        <main className="vyro-main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
