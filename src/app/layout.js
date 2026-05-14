import { Bitcount_Prop_Single, Inter, Montserrat } from "next/font/google";
import "./globals.scss";
import AOSProvider from "./components/AOSProvider";


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const bitcount = Bitcount_Prop_Single({
  variable: "--font-bitcount",
  subsets: ["latin"],
})



export const metadata = {
  title: "Portfolio - Vu Nguyen",
  description: "Wellcome to my portfolio website Vu Nguyen Dev",
};

export default function RootLayout({ children }) {

  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${montserrat.variable} ${bitcount.variable} antialiased `}
        suppressHydrationWarning={true}
      >

        <main className="pt-[var(--hd)]">
          <AOSProvider>{children}</AOSProvider>
        </main>
      </body>
    </html>
  );
}
