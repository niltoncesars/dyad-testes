import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./globals.css";

// Set TomTom Maps API key using Vite's import.meta.env
if (import.meta.env.VITE_TOMTOM_API_KEY) {
  (window as any).TOMTOM_API_KEY = import.meta.env.VITE_TOMTOM_API_KEY;
}

createRoot(document.getElementById("root")!).render(<App />);