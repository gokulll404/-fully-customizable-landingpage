import React, { useEffect } from "react";
import { useSettings } from "../context/SettingsContext";
import "./landingpage.css";
import type { CSSProperties } from "react";

const LandingPage: React.FC = () => {
  const { settings } = useSettings();

  useEffect(() => {
    document.documentElement.style.setProperty("--primary", settings.primaryColor);
    document.body.style.fontFamily = settings.fontFamily;
  }, [settings.primaryColor, settings.fontFamily]);

  return (
    <div
      className={`landing-wrapper theme-${settings.themePreset} layout-${settings.heroLayout}`}
      style={{
        backgroundColor: settings.primaryColor,
        backgroundImage: settings.heroBackground
          ? `url(${settings.heroBackground})`
          : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundBlendMode: settings.heroBackground ? "overlay" : "normal",
        minHeight: "100vh",
      }}
    >
      <header className="landing-header">
        {settings.logoUrl && (
          <img
            src={settings.logoUrl}
            className="landing-logo animate-fade"
            alt="logo"
          />
        )}
      </header>

      <section
        className="landing-hero"
        style={{
          textAlign: settings.textAlign as CSSProperties["textAlign"],
        }}
      >
        <h1
          className="landing-title animate-up"
          style={{
            fontSize: settings.headingSize,
          }}
        >
          {settings.headline}
        </h1>

        <p
          className="landing-subtext animate-up"
          style={{
            fontSize: settings.subtextSize,
          }}
        >
          {settings.subtext}
        </p>

        <button
          className="landing-btn animate-up"
          style={{
            backgroundColor: "var(--primary)",
          }}
        >
          {settings.buttonText}
        </button>
      </section>
    </div>
  );
};

export default LandingPage;
