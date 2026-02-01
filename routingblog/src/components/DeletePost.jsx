import React from "react";
import { Trash2 } from "lucide-react";
import { usePosts } from "../contexts/PostContext";
import { useAuth } from "../contexts/AuthContext";

const DeletePost = ({ postId, post }) => {
  const { deletePost } = usePosts();
  const { user } = useAuth();

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (
      window.confirm(
        "Are you sure you want to delete this post? This action cannot be undone.",
      )
    ) {
      deletePost(postId);
    }
  };

  // Only show delete button if user is logged in and is the author
  const isAuthor = user && post && post.author.id === user.id;

  if (!isAuthor) {
    return null;
  }

  return (
    <button
      onClick={handleDelete}
      className="inline-flex items-center space-x-1 text-red-600 hover:text-red-700 font-medium hover:bg-red-50 px-3 py-1 rounded transition-colors"
    >
      <Trash2 size={16} />
      <span>Delete</span>
    </button>
  );
};

export default DeletePost;
