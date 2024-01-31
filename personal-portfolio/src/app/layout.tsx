import type { Metadata } from "next";
// import { Inter } from "next/font/google";
import "./globals.css";
import NavBar from "./components/NavBar/navbar";
import DarkMode from './components/DarkMode/darkmode';

// const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Carol Liu | SWE + Data Science",
  description: "Portfolio for Carol Liu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-questrial">
        <NavBar/>
        <DarkMode/>
        {children}
        </body>
    </html>
  );
}
