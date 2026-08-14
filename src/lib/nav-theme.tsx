"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "blush" | "party";

const NavThemeContext = createContext<{
  theme: Theme;
  setTheme: (t: Theme) => void;
}>({ theme: "blush", setTheme: () => {} });

export function useNavTheme() {
  return useContext(NavThemeContext);
}

export function NavThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("blush");

  useEffect(() => {
    const onBlush = () => setTheme("blush");
    const onParty = () => setTheme("party");
    window.addEventListener("vivacious:blush", onBlush);
    window.addEventListener("vivacious:party", onParty);
    return () => {
      window.removeEventListener("vivacious:blush", onBlush);
      window.removeEventListener("vivacious:party", onParty);
    };
  }, []);

  return (
    <NavThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </NavThemeContext.Provider>
  );
}

export function dispatchBlush() {
  window.dispatchEvent(new Event("vivacious:blush"));
}

export function dispatchParty() {
  window.dispatchEvent(new Event("vivacious:party"));
}
