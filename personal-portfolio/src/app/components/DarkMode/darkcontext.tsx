'use client'
import React, { createContext, useState, useContext, ReactNode } from 'react';

type Dark = true | false;

type ColorScheme = {
  div: string;
  body: string;
  text: string;
};

// CONTEXT
interface ModeContextType {
  mode: Dark;
  toggleMode: () => void;
  colors: ColorScheme;
  img: string;
}

const ModeContext = createContext<ModeContextType | undefined>(undefined);

export const useMode = () => {
  const context = useContext(ModeContext);
  if (!context) {
    throw new Error('useMode must be used within a ModeProvider');
  }
  return context;
};


// PROVIDER: passes values
interface ModeProviderProps {
  children: ReactNode;
}

export const ModeProvider: React.FC<ModeProviderProps> = ({ children }) => {
  const darkColors:ColorScheme = {div: "#303840", body: "#051329", text: "#f2f2f2"}; // navbar/div background, body background, text/border color
  const lightColors:ColorScheme = {div: "#d7d9db", body: "#f2f2f2", text: "#051329"};

  const [mode, setMode] = useState<Dark>(true);
  const [colors, setColors] = useState<ColorScheme>(darkColors);
  const [img, setImg] = useState("/images/moon.png");
  // var colors = darkColors;

  const toggleMode = () => {
    setMode(!mode);
    if (mode){ // if dark mode
      setColors(darkColors);
      setImg("/images/moon.png");
    } else {
      setColors(lightColors);
      setImg("/images/sun.png");
    }
  };


  return (
    <ModeContext.Provider value={{ mode, toggleMode, colors, img}}>
      {children}
    </ModeContext.Provider>
  );
};