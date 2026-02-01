// pages/Post.jsx
import { useParams, useNavigate } from "react-router-dom";
import { usePosts } from "../contexts/PostContext";
import { useAuth } from "../contexts/AuthContext";
import { ArrowLeft, Calendar, User, Clock, Share2, Trash2 } from "lucide-react";

export default function Post() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { posts, removePost } = usePosts();
  const { user } = useAuth();
  const post = posts.find((p) => p.id === id);

  const handleDelete = () => {
    if (
      window.confirm(
        "Are you sure you want to delete this post? This action cannot be undone.",
      )
    ) {
      removePost(id);
      navigate("/dashboard");
    }
  };

  const isAuthor = user && post && post.author.id === user.id;

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 flex items-center justify-center">
        <div className="text-center max-w-md">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Post Not Found
          </h1>
          <p className="text-gray-600 mb-8">
            The post you're looking for doesn't exist.
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-8 p-2 rounded-lg hover:bg-white transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Dashboard</span>
        </button>

        {/* Post Header */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          {/* Hero Section */}
          <div className="bg-linear-to-r from-blue-600 via-purple-600 to-indigo-600 p-12 text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-blue-100">
              <div className="flex items-center space-x-2">
                <User size={18} />
                <span className="font-medium">{post.author.name}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar size={18} />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={18} />
                <span>5 min read</span>
              </div>
            </div>
          </div>

          {/* Featured Image Placeholder */}
          <div className="h-64 md:h-96 bg-linear-to-br from-gray-100 via-blue-50 to-purple-50 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                🖼️
              </div>
              <p className="font-medium">Featured Image</p>
            </div>
          </div>
        </div>

        {/* Post Content */}
        <div className="bg-white rounded-2xl shadow-lg p-12 prose prose-lg max-w-none">
          {/* Excerpt */}
          <blockquote className="border-l-4 border-blue-500 pl-6 italic text-lg text-gray-700 mb-12">
            "{post.excerpt}"
          </blockquote>

          {/* Main Content */}
          <div className="prose prose-gray max-w-none leading-relaxed">
            <p>{post.content}</p>

            <div className="my-12 p-8 bg-linear-to-r from-blue-50 to-purple-50 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Key Takeaways
              </h3>
              <ul className="space-y-2 text-lg">
                <li>• React makes building UIs fast and fun</li>
                <li>• Router enables multi-page apps</li>
                <li>• Tailwind speeds up styling</li>
              </ul>
            </div>

            <p>
              This post demonstrates how modern React patterns work together to
              create production-ready applications.
            </p>
          </div>

          {/* Post Meta Footer */}
          <div className="border-t pt-8 mt-12 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>👀 1.2k views</span>
              <span>💬 23 comments</span>
            </div>

            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 p-2 rounded-lg hover:bg-blue-50 transition-colors">
                <Share2 size={18} />
                <span>Share</span>
              </button>
              {isAuthor && (
                <button
                  onClick={handleDelete}
                  className="flex items-center space-x-2 text-red-600 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={18} />
                  <span>Delete</span>
                </button>
              )}
              <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Read Next Post
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
