import {
  Code2,
  LayoutDashboard,
  Search,
  Heart,
  GitCompareArrows,
  Settings,
  Menu,
  X,
  Sun,
  Moon,
  Sparkles,
} from "lucide-react";

import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useSettings } from "../context/AppSettingsContext";

const links = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Explore Developers", path: "/search", icon: Search },
  { name: "Favourites", path: "/favorites", icon: Heart },
  { name: "Compare", path: "/compare", icon: GitCompareArrows },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { mode, setMode } = useSettings();

  const sidebar = (
    <div className="flex h-full flex-col p-5">
      <div className="mb-10 flex items-center gap-3">
        <div className="rounded-xl bg-violet-600 p-2 text-white">
          <Code2 size={25} />
        </div>
        <div>
          <h1 className="text-xl font-black">DevFinder</h1>
          <p className="muted text-xs">GitHub Explorer</p>
        </div>
      </div>

      <p className="muted mb-4 text-xs font-bold uppercase tracking-widest">
        Workspace
      </p>

      <nav className="flex-1 space-y-2">
        {links.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                isActive
                  ? "nav-active"
                  : "muted hover:bg-violet-500/10 hover:text-violet-500"
              }`
            }
          >
            <item.icon size={19} />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="rounded-2xl bg-violet-500/10 p-4">
        <Sparkles className="mb-2 text-violet-500" />
        <p className="font-bold">Explore more</p>
        <p className="muted mt-1 text-xs">
          Discover amazing developers around the world.
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-[var(--border)] bg-[var(--card)] lg:block">
        {sidebar}
      </aside>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            />

            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              className="fixed inset-y-0 left-0 z-50 w-72 bg-[var(--card)] lg:hidden"
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute right-4 top-4"
              >
                <X />
              </button>
              {sidebar}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[var(--border)] bg-[var(--card)]/90 px-5 backdrop-blur-xl sm:px-8">
          <button onClick={() => setOpen(true)} className="lg:hidden">
            <Menu size={24} />
          </button>

          <div>
            <p className="text-sm font-bold">Welcome to DevFinder 👋</p>
            <p className="muted text-xs">Your developer workspace</p>
          </div>

          <button
            onClick={() => setMode(mode === "dark" ? "light" : "dark")}
            className="rounded-xl border border-[var(--border)] p-3 transition hover:bg-violet-500/10"
          >
            {mode === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
        </header>

        <main className="mx-auto max-w-[1600px] p-5 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={window.location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}