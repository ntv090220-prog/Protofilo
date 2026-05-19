import { Inter, Montserrat, Orbitron } from "next/font/google";
import "./globals.scss";
import AOSProvider from "./components/AOSProvider";




const orbitron = Orbitron({
  variable: "--font-orbitron",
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
        className={`${orbitron.variable} antialiased `}
        suppressHydrationWarning={true}
      >

        <main className="pt-[var(--hd)]">
          <AOSProvider>{children}</AOSProvider>
        </main>
      </body>
    </html>
  );
}
