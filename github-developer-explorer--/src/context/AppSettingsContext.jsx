import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const SettingsContext = createContext(null);

export const themes = [
  ["violet", "Violet", "#7c3aed"],
  ["ocean", "Ocean", "#0284c7"],
  ["emerald", "Emerald", "#059669"],
  ["rose", "Rose", "#e11d48"],
  ["amber", "Amber", "#d97706"],
  ["midnight", "Midnight", "#6366f1"],
  ["sunset", "Sunset", "#ea580c"],
  ["lavender", "Lavender", "#a855f7"],
];

export function SettingsProvider({ children }) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("df-theme") || "violet"
  );

  const [mode, setMode] = useState(
    () => localStorage.getItem("df-mode") || "light"
  );

  const [view, setView] = useState(
    () => localStorage.getItem("df-view") || "grid"
  );

  const [recent, setRecent] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("df-recent")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("df-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
    localStorage.setItem("df-mode", mode);
  }, [mode]);

  useEffect(() => {
    localStorage.setItem("df-view", view);
  }, [view]);

  useEffect(() => {
    localStorage.setItem("df-recent", JSON.stringify(recent));
  }, [recent]);

  const toggleMode = () => {
    setMode((previous) =>
      previous === "light" ? "dark" : "light"
    );
  };

  const addRecent = (user) => {
    setRecent((previous) => {
      const updated = [
        user,
        ...previous.filter((item) => item.login !== user.login),
      ];

      return updated.slice(0, 8);
    });
  };

  const resetSettings = () => {
    setTheme("violet");
    setMode("light");
    setView("grid");
    setRecent([]);
  };

  return (
    <SettingsContext.Provider
      value={{
        theme,
        setTheme,
        mode,
        setMode,
        toggleMode,
        view,
        setView,
        recent,
        addRecent,
        resetSettings,
        themes,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);

  if (!context) {
    throw new Error(
      "useSettings must be used inside SettingsProvider"
    );
  }

  return context;
}