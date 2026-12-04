import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";
import MainHeader from "./layouts/main-header";

const cormorantGaramond = Cormorant_Garamond({
  weight: "500",
});
const lato = Cormorant_Garamond({
  variable: "--font-lato",
});

export const metadata = {
  title: "Hair Studio",
  description: "Kestrel Hair Studio - Ochre Sunlit",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.className} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <MainHeader />
        {children}
      </body>
    </html>
  );
}
