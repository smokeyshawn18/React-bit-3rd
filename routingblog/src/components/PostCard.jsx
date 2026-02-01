// components/PostCard.js
import { Link } from "react-router-dom";
import { User, Calendar, Eye } from "lucide-react";
import DeletePost from "./DeletePost";

export default function PostCard({ post }) {
  return (
    <Link
      to={`/posts/${post.id}`}
      className="group block bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
    >
      {/* Featured Image */}
      <div className="h-48 bg-linear-to-br from-blue-400 to-purple-500 group-hover:from-blue-500 group-hover:to-purple-600 transition-all duration-300"></div>

      {/* Content */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
          {post.excerpt}
        </p>

        {/* Meta Info */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <User size={16} />
              <span>{post.author.name}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar size={16} />
              <span>{post.date}</span>
            </div>
          </div>

          <div className="flex items-center space-x-1 text-sm text-gray-400">
            <Eye size={16} />
            <span>1.2k views</span>
          </div>
        </div>

        {/* Read More Button */}
        <div className="border-t pt-4 flex items-center justify-between">
          <span className="inline-flex items-center space-x-2 text-blue-600 font-medium group-hover:text-blue-700 transition-colors">
            Read More
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </span>
          <DeletePost postId={post.id} post={post} />
        </div>
      </div>
    </Link>
  );
}
