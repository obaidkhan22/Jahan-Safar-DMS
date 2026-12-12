import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ThemeProvider } from "./contexts/ThemeContext.tsx";
import { DarkModeProvider } from "./contexts/DarkModeContext.tsx";

import "./i18n";
import "@fontsource-variable/vazirmatn";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DarkModeProvider defaultTheme="dark" storageKey="vite-ui-theme">
    <ThemeProvider >
      <App />
    </ThemeProvider>
    </DarkModeProvider>
  </StrictMode>,
);
