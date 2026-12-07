import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import GlobalStyle from "./styles/GlobalStyle.js";
import { ContextToggleProvider } from "./context/ContextToggleMode.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ContextToggleProvider>
      <GlobalStyle />
      <App />
    </ContextToggleProvider>
  </StrictMode>,
);
