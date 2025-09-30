import { useLocation } from "@tanstack/react-router";

export function useIsFr() {
  const location = useLocation().pathname;
  // console.log('location', location)
  return location.startsWith("/fr");
}
