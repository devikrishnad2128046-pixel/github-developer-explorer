import { motion } from "framer-motion";
import { Code2, Heart, ExternalLink, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function DeveloperCard({ user, profile }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const saved = isFavorite(user.login);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="card overflow-hidden p-5 transition hover:border-violet-400"
    >
      <div className="flex items-start justify-between">
        <img
          src={user.avatar_url}
          alt={user.login}
          className="h-16 w-16 rounded-2xl object-cover"
        />

        <button
          onClick={() => toggleFavorite(user)}
          className="rounded-xl border border-[var(--border)] p-2"
        >
          <Heart
            size={19}
            className={saved ? "fill-red-500 text-red-500" : ""}
          />
        </button>
      </div>

      <h3 className="mt-4 text-lg font-bold">
        {profile?.name || user.login}
      </h3>

      <p className="text-sm text-violet-500">@{user.login}</p>

      <div className="muted mt-4 flex items-center gap-2 text-sm">
        <Users size={16} />
        {profile ? `${profile.followers} followers` : "GitHub Developer"}
      </div>

      <div className="mt-5 flex gap-2">
        <Link
          to={`/developer/${user.login}`}
          className="btn-primary flex-1 justify-center"
        >
          View Profile
        </Link>

        <a
          href={user.html_url}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
          aria-label="Open GitHub profile"
        >
          <Code2 size={18} />
          <ExternalLink size={14} />
        </a>
      </div>
    </motion.div>
  );
}