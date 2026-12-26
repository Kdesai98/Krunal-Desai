import "./globals.css";
import { Baskervville, Libre_Baskerville } from "next/font/google";
import Navbar from "@/components/Navbar";
import { Instrument_Sans } from "next/font/google";
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--sans" });

const libre = Libre_Baskerville({ subsets: ["latin"], weight: ["400", "700"], variable: "--libre" });
const baskervville = Baskervville({ subsets: ["latin"], weight: "400" });

export const metadata = {
  title: "Krunal Desai - Wildlife Photography",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${libre.variable} ${baskervville.className}`}><Navbar />{children}</body>
    </html>
  );
}
