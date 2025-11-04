import { createContext, useState, useContext, ReactNode } from "react";
import Cookies from "js-cookie";
import type { CityKey } from "@/components/prayer/OtherCities";
import { CityKeys } from "@/components/prayer/OtherCities";

interface SharedStateContextType {
  city: CityKey;
  setCity: (value: CityKey) => void;
}

const SharedStateContext = createContext<SharedStateContextType | undefined>(
  undefined,
);

export const SharedStateProvider = ({ children }: { children: ReactNode }) => {
  // const [city, setCity] = useState(Cookies.get("city") ?? "Alger");
  const cookeCity = Cookies.get("city");
  const [city, setCity] = useState(
    CityKeys.indexOf(cookeCity) !== -1 ? cookeCity : "alger",
  );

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
