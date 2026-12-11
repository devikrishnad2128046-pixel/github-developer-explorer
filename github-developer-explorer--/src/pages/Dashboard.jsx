import { motion } from "framer-motion";

import {
  Code2,
  Users,
  Heart,
  Search,
  ArrowUpRight,
  Clock,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import DeveloperCard from "../components/DeveloperCard";
import { useDevelopers } from "../context/DeveloperContext";
import { useFavorites } from "../context/FavoritesContext";
import { useSettings } from "../context/AppSettingsContext";

const chartData = [
  { day: "Mon", searches: 12 },
  { day: "Tue", searches: 19 },
  { day: "Wed", searches: 15 },
  { day: "Thu", searches: 28 },
  { day: "Fri", searches: 22 },
  { day: "Sat", searches: 35 },
  { day: "Sun", searches: 30 },
];

export default function Dashboard() {
  const { results, searchCount } = useDevelopers();
  const { favorites } = useFavorites();
  const { recent } = useSettings();

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="OVERVIEW"
        title="Developer Dashboard"
        description="Explore GitHub developers and manage your favourite profiles."
        action={
          <Link to="/search" className="btn-primary">
            <Search size={17} />
            Explore developers
          </Link>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Search Requests"
          value={searchCount}
          icon={Search}
          caption="Total search requests"
        />

        <StatCard
          title="Favourite Developers"
          value={favorites.length}
          icon={Heart}
          caption="Saved profiles"
        />

        <StatCard
          title="Recent Profiles"
          value={recent.length}
          icon={Clock}
          caption="Recently viewed"
        />

        <StatCard
          title="Latest Results"
          value={results.length}
          icon={Users}
          caption="Developers found"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="card p-6">
          <div className="mb-6">
            <h2 className="text-lg font-bold">Search Activity</h2>
            <p className="muted text-sm">
              Sample weekly activity overview
            </p>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient
                    id="searchGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="5%"
                      stopColor="#8b5cf6"
                      stopOpacity={0.35}
                    />
                    <stop
                      offset="95%"
                      stopColor="#8b5cf6"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  opacity={0.15}
                />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis axisLine={false} tickLine={false} />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="searches"
                  stroke="#8b5cf6"
                  strokeWidth={3}
                  fill="url(#searchGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold">Quick Actions</h2>
              <p className="muted text-sm">
                Explore your workspace
              </p>
            </div>

            <Code2 size={23} />
          </div>

          {[
            {
              title: "Find Developers",
              desc: "Search GitHub profiles",
              to: "/search",
              icon: Search,
            },
            {
              title: "My Favourites",
              desc: "View saved developers",
              to: "/favorites",
              icon: Heart,
            },
            {
              title: "Compare Profiles",
              desc: "Compare two developers",
              to: "/compare",
              icon: Users,
            },
          ].map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ x: 5 }}
              className="mb-3"
            >
              <Link
                to={item.to}
                className="flex items-center justify-between rounded-xl border border-[var(--border)] p-4 transition hover:border-violet-400"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-violet-500/10 p-3 text-violet-500">
                    <item.icon size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="muted text-xs">{item.desc}</p>
                  </div>
                </div>

                <ArrowUpRight size={18} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Recently Viewed</h2>
            <p className="muted text-sm">
              Your recent developer profiles
            </p>
          </div>

          <Link
            to="/search"
            className="text-sm font-semibold text-violet-500"
          >
            Explore more →
          </Link>
        </div>

        {recent.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {recent.slice(0, 3).map((user) => (
              <DeveloperCard key={user.login} user={user} />
            ))}
          </div>
        ) : (
          <div className="card p-10 text-center">
            <Users
              className="mx-auto mb-3 text-violet-500"
              size={35}
            />

            <p className="font-semibold">
              No recent profiles yet
            </p>

            <p className="muted mt-1 text-sm">
              Search for a developer to get started.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}