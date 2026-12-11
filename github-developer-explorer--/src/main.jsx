import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "./index.css";

import { DeveloperProvider } from "./context/DeveloperContext.jsx";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";
import { SettingsProvider } from "./context/AppSettingsContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <SettingsProvider>
        <FavoritesProvider>
          <DeveloperProvider>
            <App />
          </DeveloperProvider>
        </FavoritesProvider>
      </SettingsProvider>
    </BrowserRouter>
  </React.StrictMode>
);