import React, { createContext, useContext, useState } from "react";

export interface SettingsType {
  primaryColor: string;
  logoUrl: string;
  headline: string;
  subtext: string;
  themePreset: "default" | "dark" | "neon" | "glass";
  fontFamily: string;
  heroLayout: "center" | "left" | "right";
  heroBackground: string;

  // NEW CUSTOM TEXT FIELDS
  buttonText: string;
  headingSize: string;
  subtextSize: string;
  textAlign: "center" | "left" | "right";
}

interface SettingsContextType {
  settings: SettingsType;
  updateSettings: (newSettings: Partial<SettingsType>) => void;
}

const defaultSettings: SettingsType = {
  primaryColor: "#4c6fff",
  logoUrl: "",
  headline: "Welcome to Our Website",
  subtext: "This is a customizable landing page",
  themePreset: "default",
  fontFamily: "Inter, sans-serif",
  heroLayout: "center",
  heroBackground: "",

  buttonText: "Explore",
  headingSize: "3.4rem",
  subtextSize: "1.2rem",
  textAlign: "center",
};

const SettingsContext = createContext<SettingsContextType>({
  settings: defaultSettings,
  updateSettings: () => {},
});

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [settings, setSettings] = useState<SettingsType>(() => {
    const saved = localStorage.getItem("site-settings");
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  const updateSettings = (newSettings: Partial<SettingsType>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    localStorage.setItem("site-settings", JSON.stringify(updated));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
