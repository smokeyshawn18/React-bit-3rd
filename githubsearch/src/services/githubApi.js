import axios from "axios";

const githubApi = axios.create({
  baseURL: "https://api.github.com",
  timeout: 5000,
});

githubApi.interceptors.response.use(
  (res) => res,
  (error) => {
    if (
      error.response?.status === 403 &&
      error.response.headers["x-ratelimit-remaining"] === "0"
    ) {
      error.message = "GitHub API rate limit exceeded. Try again later.";
    }
    return Promise.reject(error);
  },
);

export const fetchGithubUser = async (username, signal) => {
  const res = await githubApi.get(`/users/${username}`, { signal });
  return res.data;
};
