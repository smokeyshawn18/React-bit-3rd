import { useEffect, useState } from "react";
import { fetchGithubUser } from "../services/githubApi";

export const useGithubUser = (searchTerm) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // 1. Guard clause
    if (!searchTerm || searchTerm.length < 3) {
      setUser(null);
      setError(null);
      return;
    }

    const controller = new AbortController();

    const fetchUser = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchGithubUser(searchTerm, controller.signal);
        setUser(data);
      } catch (err) {
        // Axios uses 'CanceledError' for aborted requests
        if (err.name === "CanceledError") {
          console.log("Request cancelled");
          return;
        }
        setError(err.message || "User not found");
      } finally {
        // Always set loading to false
        setLoading(false);
      }
    };

    fetchUser();

    // 2. Cleanup: Cancels the network request if searchTerm changes again
    return () => controller.abort();
  }, [searchTerm]);

  return { user, loading, error };
};
