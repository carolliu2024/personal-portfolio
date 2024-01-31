'use client'
import React, { createContext, useState, useContext, ReactNode } from 'react';

type Dark = true | false;

// CONTEXT
interface ModeContextType {
  mode: Dark;
  toggleMode: () => void;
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
  const [mode, setMode] = useState<Dark>(true);

  const toggleMode = () => {
    setMode((prevMode) => !prevMode);
  };

  return (
    <ModeContext.Provider value={{ mode, toggleMode }}>
      {children}
    </ModeContext.Provider>
  );
};