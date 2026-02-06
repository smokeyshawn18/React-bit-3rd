// components/UserCard.jsx
import React from "react";
import { Users, MapPin, Link as LinkIcon } from "lucide-react";

const UserCard = ({ user }) => {
  return (
    <div className="mt-8 bg-white shadow-lg rounded-xl p-6 max-w-md mx-auto">
      <div className="flex items-center gap-4">
        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-20 h-20 rounded-full"
        />
        <div>
          <h2 className="text-xl font-semibold">{user.name || user.login}</h2>
          <p className="text-gray-500">@{user.login}</p>
        </div>
      </div>

      <div className="mt-4 space-y-2 text-gray-700">
        {user.bio && <p>{user.bio}</p>}

        <div className="flex items-center gap-2">
          <Users size={18} />
          <span>
            {user.followers} followers • {user.following} following
          </span>
        </div>

        {user.location && (
          <div className="flex items-center gap-2">
            <MapPin size={18} />
            <span>{user.location}</span>
          </div>
        )}

        {user.blog && (
          <div className="flex items-center gap-2">
            <LinkIcon size={18} />
            <a
              href={user.blog}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:underline"
            >
              {user.blog}
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

// Prevents re-renders if user prop hasn't changed
export default React.memo(UserCard);
