import { useParams, useNavigate } from "react-router-dom";
import { posts } from "../data/posts";
import { ArrowLeft, Calendar, User } from "lucide-react";

export default function Post() {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="text-center mt-20">
        <h1 className="text-3xl font-bold mb-4">Post not found</h1>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto mt-12">
      <button
        onClick={() => navigate("/dashboard")}
        className="flex items-center space-x-2 mb-8 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft size={20} />
        <span>Back to Dashboard</span>
      </button>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-linear-to-r from-blue-600 to-purple-600 p-8 text-white">
          <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
          <div className="flex items-center space-x-4 text-blue-100">
            <div className="flex items-center space-x-2">
              <User size={18} />
              <span>{post.author.name}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar size={18} />
              <span>{post.date}</span>
            </div>
          </div>
        </div>

        <div className="p-12">
          <p className="text-xl text-gray-600 mb-8">{post.excerpt}</p>
          <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center mb-8">
            <span className="text-gray-500">Featured Image</span>
          </div>
          <div className="prose max-w-none">
            <p>{post.content}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
