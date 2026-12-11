import { useState } from "react";
import { getUser } from "../services/github";
import { GitCompareArrows, Search, Users, BookOpen, Star } from "lucide-react";

export default function Compare() {
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const compareUsers = async (e) => {
    e.preventDefault();

    if (!first.trim() || !second.trim()) {
      setError("Enter both GitHub usernames.");
      return;
    }

    setLoading(true);
    setError("");
    setUsers([]);

    try {
      const responses = await Promise.all([
        getUser(first.trim()),
        getUser(second.trim()),
      ]);

      setUsers(responses.map((response) => response.data));
    } catch {
      setError("Unable to find one or both GitHub users.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold text-violet-500">DEVELOPER TOOLS</p>
        <h1 className="mt-2 text-3xl font-bold">Compare Developers</h1>
        <p className="muted mt-2">Compare two GitHub developers side by side.</p>
      </div>

      <form onSubmit={compareUsers} className="card flex flex-col gap-4 p-6 md:flex-row">
        <input
          className="input flex-1"
          placeholder="First GitHub username"
          value={first}
          onChange={(e) => setFirst(e.target.value)}
        />
        <input
          className="input flex-1"
          placeholder="Second GitHub username"
          value={second}
          onChange={(e) => setSecond(e.target.value)}
        />
        <button className="btn-primary" disabled={loading}>
          <GitCompareArrows size={18} />
          {loading ? "Comparing..." : "Compare"}
        </button>
      </form>

      {error && <p className="text-red-500">{error}</p>}

      {users.length === 2 && (
        <div className="grid gap-5 md:grid-cols-2">
          {users.map((user) => (
            <div key={user.id} className="card p-6 text-center">
              <img
                src={user.avatar_url}
                alt={user.login}
                className="mx-auto h-24 w-24 rounded-full"
              />
              <h2 className="mt-4 text-xl font-bold">{user.name || user.login}</h2>
              <p className="muted">@{user.login}</p>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-violet-500/10 p-4">
                  <Users className="mx-auto mb-2 text-violet-500" />
                  <p className="text-xl font-bold">{user.followers}</p>
                  <p className="muted text-sm">Followers</p>
                </div>

                <div className="rounded-xl bg-violet-500/10 p-4">
                  <Users className="mx-auto mb-2 text-violet-500" />
                  <p className="text-xl font-bold">{user.following}</p>
                  <p className="muted text-sm">Following</p>
                </div>

                <div className="rounded-xl bg-violet-500/10 p-4">
                  <BookOpen className="mx-auto mb-2 text-violet-500" />
                  <p className="text-xl font-bold">{user.public_repos}</p>
                  <p className="muted text-sm">Repositories</p>
                </div>

                <div className="rounded-xl bg-violet-500/10 p-4">
                  <Star className="mx-auto mb-2 text-violet-500" />
                  <p className="text-xl font-bold">{user.public_gists}</p>
                  <p className="muted text-sm">Public Gists</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}