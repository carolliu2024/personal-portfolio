import type { Metadata } from "next";
import "./globals.css";
import NavBar from "./components/NavBar/navbar";
import { ModeProvider } from "./components/DarkMode/darkcontext";
import DarkMode from './components/DarkMode/darkmode';
import { useMode } from "./components/DarkMode/darkcontext";
// import DarkScreen from "./components/DarkMode/darkComponents";
// import { DarkScreen } from "./components/DarkMode/darkComponents";
import { DarkElement } from "./components/DarkMode/darkComponents";

export const metadata: Metadata = {
  title: "Carol Liu | SWE + Data Science",
  description: "Portfolio for Carol Liu",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) { 
  // const { toggleMode , colors, img} = useMode();

  return (
    <html lang="en">
      <ModeProvider>
        <DarkElement tag = "body" className = "font-questrial">
          
            <DarkMode/>

            <NavBar/>
            {/* <ModeProvider> */}
            {children}
            {/* </ModeProvider> */}

        </DarkElement>
      </ModeProvider>
      
    </html>
  );
}
