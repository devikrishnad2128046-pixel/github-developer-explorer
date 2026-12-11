import { motion } from "framer-motion";
import {
  Palette,
  Sun,
  Moon,
  LayoutGrid,
  List,
  RotateCcw,
  Check,
  Sparkles,
} from "lucide-react";

import { useSettings } from "../context/AppSettingsContext";

export default function Settings() {
  const {
    theme,
    setTheme,
    mode,
    toggleMode,
    view,
    setView,
    resetSettings,
    themes,
  } = useSettings();

  return (
    <div className="animate-page space-y-8">

      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-sm font-semibold text-violet-500">
          <Sparkles size={18} />
          PERSONALIZATION
        </div>

        <h1 className="gradient-text mt-2 text-3xl font-bold">
          Settings & Appearance
        </h1>

        <p className="muted mt-2">
          Customize your developer dashboard experience.
        </p>
      </div>

      {/* Theme Section */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        className="card p-6"
      >
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
            <Palette size={22} />
          </div>

          <div>
            <h2 className="text-xl font-bold">Color Themes</h2>
            <p className="muted text-sm">
              Choose your favorite dashboard color.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {themes.map(([id, name, color], index) => (
            <motion.button
              key={id}
              onClick={() => setTheme(id)}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.96 }}
              className={`rounded-2xl border p-4 text-left transition ${
                theme === id
                  ? "border-violet-500 ring-2 ring-violet-300"
                  : "border-[var(--border)]"
              }`}
              style={{ background: "var(--background)" }}
            >
              <div
                className="mb-3 flex h-12 items-center justify-center rounded-xl"
                style={{
                  background: `linear-gradient(135deg, ${color}, ${color}88)`,
                }}
              >
                {theme === id ? (
                  <Check color="white" size={25} />
                ) : (
                  <Palette color="white" size={23} />
                )}
              </div>

              <p className="font-semibold">{name}</p>

              <div
                className="mt-2 h-1.5 rounded-full"
                style={{ backgroundColor: color }}
              />
            </motion.button>
          ))}
        </div>
      </motion.section>

      {/* Appearance Mode */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="card p-6"
      >
        <h2 className="mb-2 text-xl font-bold">Appearance Mode</h2>

        <p className="muted mb-5 text-sm">
          Switch between light and dark appearance.
        </p>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => mode !== "light" && toggleMode()}
            className={`flex items-center justify-center gap-3 rounded-xl border p-5 ${
              mode === "light"
                ? "border-violet-500 bg-violet-500/10"
                : "border-[var(--border)]"
            }`}
          >
            <Sun size={22} />
            <span className="font-semibold">Light Mode</span>
          </button>

          <button
            onClick={() => mode !== "dark" && toggleMode()}
            className={`flex items-center justify-center gap-3 rounded-xl border p-5 ${
              mode === "dark"
                ? "border-violet-500 bg-violet-500/10"
                : "border-[var(--border)]"
            }`}
          >
            <Moon size={22} />
            <span className="font-semibold">Dark Mode</span>
          </button>
        </div>
      </motion.section>

      {/* Layout View */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="card p-6"
      >
        <h2 className="mb-2 text-xl font-bold">Layout Preferences</h2>

        <p className="muted mb-5 text-sm">
          Select your preferred developer card layout.
        </p>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setView("grid")}
            className={`flex items-center justify-center gap-3 rounded-xl border p-5 ${
              view === "grid"
                ? "border-violet-500 bg-violet-500/10"
                : "border-[var(--border)]"
            }`}
          >
            <LayoutGrid size={22} />
            <span className="font-semibold">Grid View</span>
          </button>

          <button
            onClick={() => setView("list")}
            className={`flex items-center justify-center gap-3 rounded-xl border p-5 ${
              view === "list"
                ? "border-violet-500 bg-violet-500/10"
                : "border-[var(--border)]"
            }`}
          >
            <List size={22} />
            <span className="font-semibold">List View</span>
          </button>
        </div>
      </motion.section>

      {/* Reset */}
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={resetSettings}
        className="btn-primary"
      >
        <RotateCcw size={18} />
        Reset Settings
      </motion.button>

    </div>
  );
}