import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./globals.css";

// Set Google Maps API key
if (process.env.GOOGLE_MAPS_API_KEY) {
  (window as any).GOOGLE_MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY;
}

createRoot(document.getElementById("root")!).render(<App />);