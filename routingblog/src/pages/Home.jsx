import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";
import { usePosts } from "../contexts/PostContext";
import Button from "../components/Button";

export default function Home() {
  const { posts } = usePosts();

  const api = import.meta.env.API
  return (
    <div className="px-4 sm:px-6 lg:px-12">
      {/* Hero Section */}
      <div className="text-center py-10 sm:py-14 lg:py-20">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mt-6 mb-4">
          Welcome to BlogApp
        </h1>

        <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 max-w-2xl mx-auto">
          Write, share, and discover amazing stories.
        </p>

        <Button name="Login" color="blue" />
        <Button name="Start Writing" color="red" />

        <Link to="/posts/new" className="inline-block mt-4">
          New Post
        </Link>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.slice(0, 3).map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
