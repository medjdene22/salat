import { createContext, useState, useContext, ReactNode } from "react";
import Cookies from "js-cookie";

interface SharedStateContextType {
  city: string;
  setCity: (value: string) => void;
}

const SharedStateContext = createContext<SharedStateContextType | undefined>(
  undefined,
);

export const SharedStateProvider = ({ children }: { children: ReactNode }) => {
  const [city, setCity] = useState(Cookies.get("city") ?? "Algiers");

  return (
    <SharedStateContext.Provider value={{ city, setCity }}>
      {children}
    </SharedStateContext.Provider>
  );
};

export function useSharedState() {
  const context = useContext(SharedStateContext);
  if (!context) {
    throw new Error("useSharedState must be used within a SharedStateProvider");
  }
  return context;
}
