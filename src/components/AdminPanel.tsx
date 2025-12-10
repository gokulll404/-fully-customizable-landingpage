import React, { useState, useEffect } from "react";
import { useSettings } from "../context/SettingsContext";
import { Drawer } from "antd";
import "./Adminpanel.css";

const AdminPanel: React.FC = () => {
  const { settings, updateSettings } = useSettings();

  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] =
    useState<"preview" | "presets" | "text" | "colors" | "images" | "layout">(
      "preview"
    );

  // local working copy for live editing (not saved until Save)
  const [draft, setDraft] = useState(settings);

  // preview viewport toggle
  const [previewDevice, setPreviewDevice] =
    useState<"desktop" | "mobile">("desktop");

  // hero animation toggle (preview only)
  const [animateHero, setAnimateHero] = useState(true);

  // undo / redo stacks
  const [history, setHistory] = useState<any[]>([]);
  const [future, setFuture] = useState<any[]>([]);

  const pushHistory = (data: any) => {
    setHistory((prev) => [...prev, data]);
    setFuture([]); // clear redo stack
  };

  const undo = () => {
    setHistory((prevHistory) => {
      if (!prevHistory.length) return prevHistory;
      const prev = prevHistory[prevHistory.length - 1];
      setFuture((prevFuture) => [draft, ...prevFuture]);
      setDraft(prev);
      return prevHistory.slice(0, -1);
    });
  };

  const redo = () => {
    setFuture((prevFuture) => {
      if (!prevFuture.length) return prevFuture;
      const next = prevFuture[0];
      setHistory((prevHistory) => [...prevHistory, draft]);
      setDraft(next);
      return prevFuture.slice(1);
    });
  };

  const updateDraft = (field: keyof typeof draft, value: any) => {
    pushHistory(draft);
    setDraft({ ...draft, [field]: value });
  };

  // Templates (no new fields, just different combinations)
  const applyTemplate = (preset: "bold" | "minimal" | "neon") => {
    pushHistory(draft);

    if (preset === "bold") {
      setDraft({
        ...draft,
        headline: "Supercharge your digital workplace",
        subtext:
          "Create a modern experience with customizable themes, layouts, and branding.",
        buttonText: "Get Started",
        primaryColor: "#4c6fff",
        themePreset: "default",
        heroLayout: "center",
        textAlign: "center",
      });
    }

    if (preset === "minimal") {
      setDraft({
        ...draft,
        headline: "Clean. Simple. Effective.",
        subtext:
          "A distraction-free layout that focuses on content, not clutter.",
        buttonText: "Learn More",
        primaryColor: "#111827",
        themePreset: "glass",
        heroLayout: "left",
        textAlign: "left",
      });
    }

    if (preset === "neon") {
      setDraft({
        ...draft,
        headline: "Stand out with a neon hero",
        subtext:
          "Vibrant gradients and bold typography for high-impact campaigns.",
        buttonText: "Explore Now",
        primaryColor: "#ff00cc",
        themePreset: "neon",
        heroLayout: "center",
        textAlign: "center",
      });
    }
  };

  const save = () => {
    updateSettings(draft);
    alert("Settings updated!");
    setOpen(false);
  };

  // sync draft when real settings change
  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  return (
    <div className="admin-shell">
      <button className="open-settings-btn" onClick={() => setOpen(true)}>
        Edit Landing Page
      </button>

      <Drawer
        title="Landing Page Editor"
        placement="right"
        width={900}
        open={open}
        onClose={() => setOpen(false)}
      >
        <div className="v4-editor-container">
          {/* LEFT: CONTROL PANEL */}
          <div className="v4-panel">
            {/* Tabs */}
            <div className="tab-header">
              <div
                className={`tab-item ${
                  activeTab === "preview" ? "active" : ""
                }`}
                onClick={() => setActiveTab("preview")}
              >
                Preview
              </div>
              <div
                className={`tab-item ${
                  activeTab === "presets" ? "active" : ""
                }`}
                onClick={() => setActiveTab("presets")}
              >
                Presets
              </div>
              <div
                className={`tab-item ${activeTab === "text" ? "active" : ""}`}
                onClick={() => setActiveTab("text")}
              >
                Text
              </div>
              <div
                className={`tab-item ${
                  activeTab === "colors" ? "active" : ""
                }`}
                onClick={() => setActiveTab("colors")}
              >
                Colors
              </div>
              <div
                className={`tab-item ${
                  activeTab === "images" ? "active" : ""
                }`}
                onClick={() => setActiveTab("images")}
              >
                Images
              </div>
              <div
                className={`tab-item ${
                  activeTab === "layout" ? "active" : ""
                }`}
                onClick={() => setActiveTab("layout")}
              >
                Layout
              </div>
            </div>

            <div className="tab-content">
              {/* PREVIEW TAB (left side quick preview state + controls) */}
              {activeTab === "preview" && (
                <div className="settings-form">
                  <div className="field-block readonly-block">
                    <div className="preview-summary">
                      <h4>Quick Summary</h4>
                      <p>
                        <strong>Heading:</strong> {draft.headline || "—"}
                      </p>
                      <p>
                        <strong>Subheading:</strong>{" "}
                        {draft.subtext || "—"}
                      </p>
                      <p>
                        <strong>Button:</strong> {draft.buttonText || "—"}
                      </p>
                    </div>
                  </div>

                  <div className="field-block inline-toggle">
                    <span>Hero animation</span>
                    <button
                      type="button"
                      className={`toggle-pill ${
                        animateHero ? "on" : "off"
                      }`}
                      onClick={() =>
                        setAnimateHero((prevState) => !prevState)
                      }
                    >
                      <span className="pill-thumb" />
                    </button>
                  </div>

                  <div className="field-block readonly-block">
                    <p>
                      Use the tabs above to tweak text, colors, images, and layout.
                      Changes appear in the live preview on the right. Click
                      <strong> Save</strong> to make them live.
                    </p>
                  </div>
                </div>
              )}

              {/* PRESETS TAB */}
              {activeTab === "presets" && (
                <div className="settings-form preset-grid">
                  <div
                    className="preset-card bold"
                    onClick={() => applyTemplate("bold")}
                  >
                    <h4>Bold Hero</h4>
                    <p>Centered layout with a strong CTA and primary blue tone.</p>
                  </div>

                  <div
                    className="preset-card minimal"
                    onClick={() => applyTemplate("minimal")}
                  >
                    <h4>Minimal Layout</h4>
                    <p>Left-aligned with clean typography and subtle colors.</p>
                  </div>

                  <div
                    className="preset-card neon"
                    onClick={() => applyTemplate("neon")}
                  >
                    <h4>Neon Campaign</h4>
                    <p>Vibrant neon highlight theme for launches.</p>
                  </div>
                </div>
              )}

              {/* TEXT TAB */}
              {activeTab === "text" && (
                <div className="settings-form">
                  <div className="field-block">
                    <input
                      className="settings-input"
                      placeholder=" "
                      value={draft.headline}
                      onChange={(e) =>
                        updateDraft("headline", e.target.value)
                      }
                    />
                    <label className="settings-label">Heading</label>
                  </div>

                  <div className="field-block">
                    <textarea
                      className="settings-textarea"
                      placeholder=" "
                      value={draft.subtext}
                      onChange={(e) =>
                        updateDraft("subtext", e.target.value)
                      }
                    />
                    <label className="settings-label">Subheading</label>
                  </div>

                  <div className="field-block">
                    <input
                      className="settings-input"
                      placeholder=" "
                      value={draft.buttonText}
                      onChange={(e) =>
                        updateDraft("buttonText", e.target.value)
                      }
                    />
                    <label className="settings-label">CTA Button Text</label>
                  </div>

                  <div className="field-block">
                    <input
                      className="settings-input"
                      placeholder=" "
                      value={draft.headingSize}
                      onChange={(e) =>
                        updateDraft("headingSize", e.target.value)
                      }
                    />
                    <label className="settings-label">Heading Size</label>
                  </div>

                  <div className="field-block">
                    <input
                      className="settings-input"
                      placeholder=" "
                      value={draft.subtextSize}
                      onChange={(e) =>
                        updateDraft("subtextSize", e.target.value)
                      }
                    />
                    <label className="settings-label">Subtext Size</label>
                  </div>
                </div>
              )}

              {/* COLORS TAB */}
              {activeTab === "colors" && (
                <div className="settings-form">
                  <div className="field-block">
                    <input
                      type="color"
                      className="settings-color"
                      value={draft.primaryColor}
                      onChange={(e) =>
                        updateDraft("primaryColor", e.target.value)
                      }
                    />
                    <label className="settings-label">Primary Color</label>
                  </div>

                  <div className="field-block">
                    <select
                      className="settings-select"
                      value={draft.themePreset}
                      onChange={(e) =>
                        updateDraft("themePreset", e.target.value)
                      }
                    >
                      <option value="default">Default</option>
                      <option value="dark">Dark</option>
                      <option value="neon">Neon</option>
                      <option value="glass">Glass</option>
                    </select>
                    <label className="settings-label">Theme Preset</label>
                  </div>
                </div>
              )}

              {/* IMAGES TAB */}
              {activeTab === "images" && (
                <div className="settings-form">
                  <div className="field-block">
                    <input
                      type="file"
                      className="settings-input"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () =>
                          updateDraft("logoUrl", reader.result);
                        reader.readAsDataURL(file);
                      }}
                    />
                    <label className="settings-label">Logo Upload</label>
                  </div>

                  {draft.logoUrl && (
                    <div className="logo-preview">
                      <img src={draft.logoUrl} width="100%" />
                      <button
                        className="remove-btn"
                        onClick={() => updateDraft("logoUrl", "")}
                      >
                        Remove Logo
                      </button>
                    </div>
                  )}

                  <div className="field-block">
                    <input
                      type="file"
                      className="settings-input"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () =>
                          updateDraft("heroBackground", reader.result);
                        reader.readAsDataURL(file);
                      }}
                    />
                    <label className="settings-label">Hero Background</label>
                  </div>

                  {draft.heroBackground && (
                    <div className="bg-preview">
                      <img src={draft.heroBackground} width="100%" />
                      <button
                        className="remove-btn"
                        onClick={() =>
                          updateDraft("heroBackground", "")
                        }
                      >
                        Remove Background
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* LAYOUT TAB */}
              {activeTab === "layout" && (
                <div className="settings-form">
                  <div className="field-block">
                    <select
                      className="settings-select"
                      value={draft.heroLayout}
                      onChange={(e) =>
                        updateDraft("heroLayout", e.target.value)
                      }
                    >
                      <option value="center">Center</option>
                      <option value="left">Left</option>
                      <option value="right">Right</option>
                    </select>
                    <label className="settings-label">Hero Layout</label>
                  </div>

                  <div className="field-block">
                    <select
                      className="settings-select"
                      value={draft.textAlign}
                      onChange={(e) =>
                        updateDraft("textAlign", e.target.value)
                      }
                    >
                      <option value="center">Center</option>
                      <option value="left">Left</option>
                      <option value="right">Right</option>
                    </select>
                    <label className="settings-label">Text Alignment</label>
                  </div>
                </div>
              )}
            </div>

            {/* UNDO / REDO */}
            <div className="undo-redo-bar">
              <button onClick={undo} disabled={!history.length}>
                Undo
              </button>
              <button onClick={redo} disabled={!future.length}>
                Redo
              </button>
            </div>

            {/* SAVE */}
            <button className="save-btn" onClick={save}>
              Save
            </button>
          </div>

          {/* RIGHT: LIVE PREVIEW */}
          <div className="v4-preview-block">
            <div className="preview-toolbar">
              <button
                className={`device-btn ${
                  previewDevice === "desktop" ? "active" : ""
                }`}
                onClick={() => setPreviewDevice("desktop")}
              >
                Desktop
              </button>
              <button
                className={`device-btn ${
                  previewDevice === "mobile" ? "active" : ""
                }`}
                onClick={() => setPreviewDevice("mobile")}
              >
                Mobile
              </button>
            </div>

            <div
              className={`preview-frame ${previewDevice} ${
                animateHero ? "animate" : ""
              }`}
              style={{
                backgroundImage: draft.heroBackground
                  ? `url(${draft.heroBackground})`
                  : undefined,
                backgroundSize: "cover",
                backgroundPosition: "center",
                textAlign: draft.textAlign as any,
                fontFamily: draft.fontFamily,
              }}
            >
              {draft.logoUrl && (
                <img
                  src={draft.logoUrl}
                  className="preview-logo"
                  alt="logo"
                />
              )}

              <h1
                className="preview-heading"
                style={{ fontSize: draft.headingSize, color: draft.primaryColor }}
              >
                {draft.headline}
              </h1>

              <p
                className="preview-subtext"
                style={{ fontSize: draft.subtextSize }}
              >
                {draft.subtext}
              </p>

              <button
                className="preview-btn"
                style={{ backgroundColor: draft.primaryColor }}
              >
                {draft.buttonText}
              </button>
            </div>
          </div>
        </div>
      </Drawer>
    </div>
  );
};

export default AdminPanel;
