import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  Building2,
  Users,
  BookOpen,
  GitFork,
  Star,
  ExternalLink,
  Heart,
  ArrowLeft,
  LoaderCircle,
} from "lucide-react";
import { useDevelopers } from "../context/DeveloperContext";
import { useFavorites } from "../context/FavoritesContext";
import { useSettings } from "../context/AppSettingsContext";

export default function DeveloperProfile() {
  const { username } = useParams();

  const {
    selected,
    repositories,
    loading,
    error,
    loadDeveloper,
  } = useDevelopers();

  const { toggleFavorite, isFavorite } = useFavorites();
  const { addRecent } = useSettings();

  useEffect(() => {
    loadDeveloper(username).then(user => {
      if (user) addRecent(user);
    });
  }, [username]);

  if (loading) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <LoaderCircle className="animate-spin text-violet-500" size={42} />
      </div>
    );
  }

  if (error || !selected || selected.login !== username) {
    return (
      <div className="card p-10 text-center">
        <h2 className="text-xl font-bold">Developer not found</h2>
        <p className="muted mt-2">{error || "Unable to load this profile."}</p>
        <Link to="/search" className="btn-primary mt-5 inline-flex">
          <ArrowLeft size={17} /> Back to search
        </Link>
      </div>
    );
  }

  const stats = [
    { label: "Repositories", value: selected.public_repos, icon: BookOpen },
    { label: "Followers", value: selected.followers, icon: Users },
    { label: "Following", value: selected.following, icon: Users },
    { label: "Public Gists", value: selected.public_gists, icon: GitFork },
  ];

  return (
    <div className="space-y-7">
      <Link to="/search" className="muted inline-flex items-center gap-2 text-sm hover:text-violet-500">
        <ArrowLeft size={17} /> Back to search
      </Link>

      <div className="card overflow-hidden">
        <div className="h-36 bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-500" />

        <div className="p-6 sm:p-8">
          <div className="-mt-20 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <img
              src={selected.avatar_url}
              alt={selected.login}
              className="h-32 w-32 rounded-3xl border-4 border-[var(--card)] object-cover shadow-xl"
            />

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => toggleFavorite(selected)}
                className="btn-secondary"
              >
                <Heart
                  size={18}
                  className={isFavorite(selected.login) ? "fill-red-500 text-red-500" : ""}
                />
                {isFavorite(selected.login) ? "Saved" : "Add Favourite"}
              </button>

              <a
                href={selected.html_url}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <ExternalLink size={17} /> GitHub Profile
              </a>
            </div>
          </div>

          <div className="mt-5">
            <h1 className="text-3xl font-bold">
              {selected.name || selected.login}
            </h1>
            <p className="mt-1 text-violet-500">@{selected.login}</p>

            {selected.bio && (
              <p className="muted mt-4 max-w-2xl">{selected.bio}</p>
            )}

            <div className="muted mt-5 flex flex-wrap gap-5 text-sm">
              {selected.location && (
                <span className="flex items-center gap-2">
                  <MapPin size={16} /> {selected.location}
                </span>
              )}
              {selected.company && (
                <span className="flex items-center gap-2">
                  <Building2 size={16} /> {selected.company}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(item => (
          <div key={item.label} className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="muted text-sm">{item.label}</span>
              <item.icon className="text-violet-500" size={20} />
            </div>
            <p className="text-3xl font-bold">
              {(item.value || 0).toLocaleString()}
            </p>
          </div>
        ))}
      </div>

      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold">Public Repositories</h2>
          <p className="muted text-sm">
            Latest repositories from this developer
          </p>
        </div>

        {repositories.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {repositories.slice(0, 30).map(repo => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="card block p-5 transition hover:-translate-y-1 hover:border-violet-400"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-violet-500">{repo.name}</h3>
                  <ExternalLink size={16} />
                </div>

                <p className="muted mt-3 min-h-10 text-sm">
                  {repo.description || "No description available."}
                </p>

                <div className="muted mt-5 flex flex-wrap gap-4 text-xs">
                  {repo.language && <span>{repo.language}</span>}
                  <span className="flex items-center gap-1">
                    <Star size={14} /> {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork size={14} /> {repo.forks_count}
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="card p-8 text-center muted">
            No public repositories found.
          </div>
        )}
      </section>
    </div>
  );
}