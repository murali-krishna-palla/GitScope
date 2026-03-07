import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export const searchUsers = (query) => API.get(`/search-users/${encodeURIComponent(query)}`);
export const getUserProfile = (username) => API.get(`/user/${encodeURIComponent(username)}`);
export const getUserRepos = (username) => API.get(`/user/${encodeURIComponent(username)}/repos`);
export const getRecentProfiles = () => API.get("/recent-profiles");
export const starRepo = (data) => API.post("/star-repo", data);
export const getStarredRepos = () => API.get("/starred-repos");
export const deleteStarredRepo = (id) => API.delete(`/star-repo/${encodeURIComponent(id)}`);
