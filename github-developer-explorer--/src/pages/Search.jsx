import { useState } from "react";
import { Search as SearchIcon, LoaderCircle, X } from "lucide-react";
import PageHeader from "../components/PageHeader";
import DeveloperCard from "../components/DeveloperCard";
import { useDevelopers } from "../context/DeveloperContext";
import { useSettings } from "../context/AppSettingsContext";

export default function Search() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const { results, total, loading, error, search } = useDevelopers();
  const { view } = useSettings();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setPage(1);
    await search(query.trim(), 1);
  };

  const changePage = async (newPage) => {
    setPage(newPage);
    await search(query.trim(), newPage);
  };

  const totalPages = Math.min(10, Math.ceil(total / 12));

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="DISCOVER"
        title="Find GitHub Developers"
        description="Search millions of developers using their GitHub username."
      />

      <form onSubmit={handleSearch} className="card flex flex-col gap-3 p-4 sm:flex-row">
        <div className="flex flex-1 items-center gap-3 px-2">
          <SearchIcon className="text-violet-500" size={22} />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search developers... e.g. torvalds"
            className="input w-full border-0 bg-transparent outline-none"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")}>
              <X size={18} />
            </button>
          )}
        </div>

        <button disabled={loading} className="btn-primary justify-center">
          {loading ? <LoaderCircle className="animate-spin" size={18} /> : <SearchIcon size={18} />}
          Search
        </button>
      </form>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-500">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex min-h-60 items-center justify-center">
          <LoaderCircle className="animate-spin text-violet-500" size={42} />
        </div>
      ) : results.length > 0 ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">Search Results</h2>
              <p className="muted text-sm">
                Showing {results.length} developers
              </p>
            </div>
            <span className="rounded-full bg-violet-500/10 px-4 py-2 text-sm font-semibold text-violet-500">
              {total.toLocaleString()} results
            </span>
          </div>

          <div className={view === "list" ? "grid gap-4" : "grid gap-5 sm:grid-cols-2 xl:grid-cols-3"}>
            {results.map(user => (
              <DeveloperCard key={user.id} user={user} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 pt-5">
              <button
                disabled={page === 1}
                onClick={() => changePage(page - 1)}
                className="btn-secondary"
              >
                Previous
              </button>
              <span className="text-sm font-semibold">
                Page {page} / {totalPages}
              </span>
              <button
                disabled={page >= totalPages}
                onClick={() => changePage(page + 1)}
                className="btn-secondary"
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="card p-12 text-center">
          <SearchIcon className="mx-auto mb-4 text-violet-500" size={40} />
          <h2 className="text-lg font-bold">Discover developers</h2>
          <p className="muted mt-2 text-sm">
            Enter a GitHub username above to start searching.
          </p>
        </div>
      )}
    </div>
  );
}