import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import GellyControl from "./components/GellyControl";
import SmoothScroll from "./components/SmoothScroll";

import MainPage from "./pages/MainPage.jsx";
import ProjectDetails from "./pages/ProjectDetails.jsx";

import "./App.css";

export default function App() {
  return (
    <div className="app">
      <SmoothScroll />
      <GellyControl />
      <Navbar />

      <main className="page">
        <Routes>
          {/* Single Page Layout for main sections */}
          <Route path="/" element={<MainPage />} />

          {/* Keep details separate */}
          <Route path="/projects/:id" element={<ProjectDetails />} />

          {/* Redirect old routes to anchor links (handled by Navbar or manual hash) 
              For now, we map them to MainPage, but they won't auto-scroll unless we add logic.
              Better to just map them to MainPage for now to avoid 404.
          */}
          <Route path="/about" element={<MainPage />} />
          <Route path="/projects" element={<MainPage />} />
          <Route path="/contact" element={<MainPage />} />

          {/* fallback */}
          <Route path="*" element={<MainPage />} />
        </Routes>
      </main>
    </div>
  );
}
