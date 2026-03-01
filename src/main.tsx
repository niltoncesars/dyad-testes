import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./globals.css";

// Set Google Maps API key using Vite's import.meta.env
if (import.meta.env.VITE_GOOGLE_MAPS_API_KEY) {
  (window as any).GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
}

createRoot(document.getElementById("root")!).render(<App />);