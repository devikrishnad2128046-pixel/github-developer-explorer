import axios from "axios";

const api = axios.create({
  baseURL: "https://api.github.com",
  headers: {
    Accept: "application/vnd.github+json",
  },
});

export const searchUsers = (query, page = 1) =>
  api.get("/search/users", {
    params: {
      q: query,
      page,
      per_page: 12,
    },
  });

export const getUser = (username) =>
  api.get(`/users/${username}`);

export const getRepos = (username) =>
  api.get(`/users/${username}/repos`, {
    params: {
      per_page: 100,
      sort: "updated",
    },
  });

export const getFollowers = (username) =>
  api.get(`/users/${username}/followers`);

export const getFollowing = (username) =>
  api.get(`/users/${username}/following`);

export const getRepo = (owner, repo) =>
  api.get(`/repos/${owner}/${repo}`);

export const getLanguages = (owner, repo) =>
  api.get(`/repos/${owner}/${repo}/languages`);

export default api;