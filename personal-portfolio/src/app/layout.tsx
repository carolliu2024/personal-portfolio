import type { Metadata } from "next";
import "./globals.css";
import NavBar from "./components/NavBar/navbar";
import { ModeProvider } from "./components/DarkMode/darkcontext";
import DarkMode from './components/DarkMode/darkmode';
import { createContext, useContext, useState } from 'react';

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

        <ModeProvider>
          <DarkMode/>

          <NavBar/>
          {children}
        </ModeProvider>
        
        
        </body>
    </html>
  );
}
