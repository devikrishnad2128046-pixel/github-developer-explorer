import { Heart, Search } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import DeveloperCard from "../components/DeveloperCard";
import { useFavorites } from "../context/FavoritesContext";

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="YOUR COLLECTION"
        title="Favourite Developers"
        description="All your saved GitHub developer profiles in one place."
      />

      <div className="flex items-center gap-4 rounded-2xl border border-red-500/20 bg-red-500/5 p-5">
        <div className="rounded-xl bg-red-500/10 p-3 text-red-500">
          <Heart size={24} />
        </div>
        <div>
          <p className="text-2xl font-bold">{favorites.length}</p>
          <p className="muted text-sm">Saved developers</p>
        </div>
      </div>

      {favorites.length ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {favorites.map(user => (
            <DeveloperCard key={user.login} user={user} />
          ))}
        </div>
      ) : (
        <div className="card p-12 text-center">
          <Heart className="mx-auto mb-4 text-red-400" size={42} />
          <h2 className="text-xl font-bold">No favourites yet</h2>
          <p className="muted mt-2 text-sm">
            Save developers you like to see them here.
          </p>
          <Link to="/search" className="btn-primary mt-5 inline-flex">
            <Search size={17} /> Find Developers
          </Link>
        </div>
      )}
    </div>
  );
}