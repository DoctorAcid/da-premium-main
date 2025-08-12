"use client";

import { createContext, useContext, useState } from "react";

type AppContextType = {
  sideMenuOpen: boolean;
  setSideMenuOpen: (open: boolean) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [sideMenuOpen, setSideMenuOpen] = useState(false);

  return (
    <AppContext.Provider value={{ sideMenuOpen, setSideMenuOpen }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};
