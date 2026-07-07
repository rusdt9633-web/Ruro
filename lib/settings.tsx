"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type SettingsContextType = {
  language: string;
  setLanguage: (lang: string) => void;
  theme: "light" | "dark" | "system";
  setTheme: (theme: "light" | "dark" | "system") => void;
  timeZone: string;
  setTimeZone: (tz: string) => void;
  units: "metric" | "imperial";
  setUnits: (units: "metric" | "imperial") => void;
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider = ({ children }: { children: React.ReactNode }) => {
  // We cannot use useState here if it breaks SSR.
  // The goal of SettingsProvider is to manage settings.
  // Let's use a simpler approach for now to fix the build error.
  
  // Return the provider directly, and handle client-only logic inside the Provider's components if needed.
  // Actually, the issue is that SettingsProvider itself is a component that gets called during SSR.
  // Moving the state to the internal provider that only renders on client should work.
  // Wait, if SettingsProvider is used in RootLayout, it MUST be safe for SSR.

  // Let's try making the state initialization lazy or safe for SSR.
  
  return <SettingsProviderInternal>{children}</SettingsProviderInternal>;
};

const SettingsProviderInternal = ({ children }: { children: React.ReactNode }) => {
  const [settings, setSettings] = useState({
      language: "en",
      theme: "dark" as "light" | "dark" | "system",
      timeZone: "UTC",
      units: "metric" as "metric" | "imperial"
  });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem("bp-settings");
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  const setLanguage = (lang: string) => setSettings(prev => ({ ...prev, language: lang }));
  const setTheme = (theme: "light" | "dark" | "system") => setSettings(prev => ({ ...prev, theme }));
  const setTimeZone = (tz: string) => setSettings(prev => ({ ...prev, timeZone: tz }));
  const setUnits = (units: "metric" | "imperial") => setSettings(prev => ({ ...prev, units }));

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("bp-settings", JSON.stringify(settings));
  }, [settings, isMounted]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    document.documentElement.className = settings.theme === 'system' 
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : settings.theme;
  }, [settings.theme]);

  return (
    <SettingsContext.Provider value={{ ...settings, setLanguage, setTheme, setTimeZone, setUnits }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  return context || {
    language: "en",
    setLanguage: () => {},
    theme: "dark" as "light" | "dark" | "system",
    setTheme: () => {},
    timeZone: "UTC",
    setTimeZone: () => {},
    units: "metric" as "metric" | "imperial",
    setUnits: () => {}
  };
};
