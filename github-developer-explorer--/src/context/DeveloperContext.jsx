import { createContext, useContext, useState } from "react";
import { searchUsers, getUser, getRepos } from "../services/github";

const DeveloperContext = createContext(null);

export function DeveloperProvider({ children }) {
  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [repositories, setRepositories] = useState([]);
  const [searchCount, setSearchCount] = useState(0);

  const search = async (query, page = 1) => {
    setLoading(true);
    setError("");

    try {
      const response = await searchUsers(query, page);
      setResults(response.data.items || []);
      setTotal(response.data.total_count || 0);
      setSearchCount((prev) => prev + 1);
    } catch (err) {
      setError(
        err.response?.status === 403
          ? "GitHub API rate limit reached. Please try again later."
          : "Unable to search developers."
      );
    } finally {
      setLoading(false);
    }
  };

  const loadDeveloper = async (username) => {
    setLoading(true);
    setError("");
    setSelected(null);
    setRepositories([]);

    try {
      const [userResponse, repoResponse] = await Promise.all([
        getUser(username),
        getRepos(username),
      ]);

      setSelected(userResponse.data);
      setRepositories(repoResponse.data || []);

      return userResponse.data;
    } catch {
      setError("Unable to load developer profile.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return (
    <DeveloperContext.Provider
      value={{
        results,
        total,
        loading,
        error,
        selected,
        repositories,
        searchCount,
        search,
        loadDeveloper,
      }}
    >
      {children}
    </DeveloperContext.Provider>
  );
}

export function useDevelopers() {
  return useContext(DeveloperContext);
}