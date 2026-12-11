import { useState } from "react";
import { GitCompareArrows, LoaderCircle, Search, Users } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { getUser } from "../services/github";

export default function Compare() {
  const [username1, setUsername1] = useState("");
  const [username2, setUsername2] = useState("");
  const [user1, setUser1] = useState(null);
  const [user2, setUser2] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const compareUsers = async (e) => {
    e.preventDefault();

    if (!username1.trim() || !username2.trim()) {
      setError("Please enter both GitHub usernames.");
      return;
    }

    if (username1.trim().toLowerCase() === username2.trim().toLowerCase()) {
      setError("Please enter two different usernames.");
      return;
    }

    setLoading(true);
    setError("");
    setUser1(null);
    setUser2(null);

    try {
      const [first, second] = await Promise.all([
        getUser(username1.trim()),
        getUser(username2.trim()),
      ]);

      setUser1(first.data);
      setUser2(second.data);
    } catch {
      setError("Unable to find one or both users. Check the usernames.");
    } finally {
      setLoading(false);
    }
  };

  const metrics = [
    ["Followers", "followers"],
    ["Following", "following"],
    ["Public Repositories", "public_repos"],
    ["Public Gists", "public_gists"],
  ];

  return (
    <div className="space-y-7">
      <PageHeader
        eyebrow="ANALYTICS"
        title="Compare Developers"
        description="Compare GitHub statistics between two developers."
      />

      <form onSubmit={compareUsers} className="card grid gap-4 p-6 md:grid-cols-[1fr_auto_1fr] md:items-end">
        <div>
          <label className="mb-2 block text-sm font-semibold">First Developer</label>
          <input
            className="input"
            value={username1}
            onChange={e => setUsername1(e.target.value)}
            placeholder="Username 1"
          />
        </div>

        <div className="flex justify-center pb-1">
          <div className="rounded-full bg-violet-500/10 p-3 text-violet-500">
            <GitCompareArrows size={22} />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">Second Developer</label>
          <input
            className="input"
            value={username2}
            onChange={e => setUsername2(e.target.value)}
            placeholder="Username 2"
          />
        </div>

        <button disabled={loading} className="btn-primary justify-center md:col-span-3">
          {loading ? (
            <LoaderCircle size={18} className="animate-spin" />
          ) : (
            <Search size={18} />
          )}
          Compare Now
        </button>
      </form>

      {error && (
        <div className="rounded-xl bg-red-500/10 p-4 text-sm text-red-500">
          {error}
        </div>
      )}

      {user1 && user2 && (
        <div className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            {[user1, user2].map(user => (
              <div key={user.id} className="card p-6 text-center">
                <img
                  src={user.avatar_url}
                  alt={user.login}
                  className="mx-auto h-24 w-24 rounded-full object-cover"
                />
                <h2 className="mt-4 text-xl font-bold">
                  {user.name || user.login}
                </h2>
                <p className="text-sm text-violet-500">@{user.login}</p>
                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-sm font-semibold text-violet-500"
                >
                  View GitHub Profile ↗
                </a>
              </div>
            ))}
          </div>

          <div className="card overflow-hidden">
            <div className="border-b border-[var(--border)] p-5">
              <h2 className="text-lg font-bold">Statistics Comparison</h2>
            </div>

            {metrics.map(([label, key]) => {
              const a = user1[key] || 0;
              const b = user2[key] || 0;
              const max = Math.max(a, b, 1);

              return (
                <div key={key} className="border-b border-[var(--border)] p-5 last:border-0">
                  <p className="mb-4 text-center text-sm font-semibold">{label}</p>

                  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                    <div className="text-left">
                      <p className="text-xl font-bold">{a.toLocaleString()}</p>
                      <div className="mt-2 h-2 rounded-full bg-[var(--border)]">
                        <div
                          className="h-2 rounded-full bg-violet-500"
                          style={{ width: `${(a / max) * 100}%` }}
                        />
                      </div>
                    </div>

                    <span className="muted text-xs">VS</span>

                    <div className="text-right">
                      <p className="text-xl font-bold">{b.toLocaleString()}</p>
                      <div className="mt-2 flex justify-end">
                        <div className="h-2 w-full rounded-full bg-[var(--border)]">
                          <div
                            className="ml-auto h-2 rounded-full bg-cyan-500"
                            style={{ width: `${(b / max) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {!user1 && !loading && (
        <div className="card p-10 text-center">
          <Users className="mx-auto mb-3 text-violet-500" size={38} />
          <p className="font-semibold">Ready to compare?</p>
          <p className="muted mt-2 text-sm">
            Enter two GitHub usernames to see their statistics.
          </p>
        </div>
      )}
    </div>
  );
}