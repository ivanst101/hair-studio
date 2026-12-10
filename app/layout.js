import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";
import MainHeader from "./layouts/main-header";
import Footer from "./layouts/footer";

const cormorantGaramond = Cormorant_Garamond({
  weight: ["500", "600"],
  subsets: ["latin"],
  variable: "--font-cormorant",
});
const lato = Lato({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-lato",
});

export const metadata = {
  title: {
    default: "Kestrel Hair Studio | Haircuts & Styling",
    template: "%s | Kestrel Hair Studio",
  },
  description:
    "Discover precision haircuts, dimensional color, and personalized styling at Kestrel Hair Studio.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <MainHeader />
        {children}
        <Footer />
      </body>
    </html>
  );
}
