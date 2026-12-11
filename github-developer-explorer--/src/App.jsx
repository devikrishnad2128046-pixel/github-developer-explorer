import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Search from "./pages/Search";
import DeveloperProfile from "./pages/DeveloperProfile";
import Favorites from "./pages/Favorites";
import Compare from "./pages/Compare";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="search" element={<Search />} />
        <Route path="developer/:username" element={<DeveloperProfile />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="compare" element={<Compare />} />
        <Route path="settings" element={<Settings />} />
        <Route
          path="*"
          element={
            <div className="card p-10 text-center">
              <h1 className="text-3xl font-bold">404</h1>
              <p className="muted mt-2">Page not found.</p>
            </div>
          }
        />
      </Route>
    </Routes>
  );
}