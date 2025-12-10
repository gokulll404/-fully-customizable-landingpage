import React from "react";
import { SettingsProvider } from "./context/SettingsContext";
import LandingPage from "./components/LandingPage";
import AdminPanel from "./components/AdminPanel";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

const App: React.FC = () => {
  return (
    <SettingsProvider>
      <Router>
        <nav style={{ padding: 10 }}>
          <Link to="/">Landing Page</Link> | {" "}
          <Link to="/admin">Admin Panel</Link>
        </nav>

        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </Router>
    </SettingsProvider>
  );
};

export default App;
