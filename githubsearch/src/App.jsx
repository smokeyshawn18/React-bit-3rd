import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrMessage";
import { useDebouncedValue } from "./hooks/useDebouncedValue";
import { useGithubUser } from "./hooks/useGithubUser";

const App = () => {
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebouncedValue(search, 600);

  const { user, loading, error } = useGithubUser(debouncedSearch);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-6">
        GitHub User Search
      </h1>

      <SearchBar value={search} onChange={setSearch} />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {user && <UserCard user={user} />}
    </div>
  );
};

export default App;
