import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { FilterProvider } from "@/context/FilterContext";
import { PetFavProvider } from "@/context/PetFavContext";
import { PetAdoptionProvider } from "@/context/PetAdoptionContext";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "PawPal",
  description: "Always here to serve you ",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <PetFavProvider>
          <PetAdoptionProvider>
          <FilterProvider>
            <Navbar />
            {children}
            <Footer/>
          </FilterProvider>
          </PetAdoptionProvider>
        </PetFavProvider>
      </body>
    </html>
  );
}
