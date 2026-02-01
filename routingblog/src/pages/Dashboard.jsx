import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { usePosts } from "../contexts/PostContext";
import PostCard from "../components/PostCard";

export default function Dashboard() {
  const { user } = useAuth();
  const { posts } = usePosts();
  const myPosts = posts.filter((p) => p.author.id === user.id);

  return (
    <div>
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-xl text-gray-600">Welcome back, {user.name}</p>
        </div>
        <Link
          to="/posts/new"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 flex items-center space-x-2"
        >
          <span>New Post</span>
        </Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
