import { useState } from "react";
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "./ui/avatar";
import Abc from "./Useeffect";

const User = ({ N }) => {
  const jerseys = [
    {
      name: "",
    },
    {},
  ];

  const players = [
    {
      name: "",
      position: "",
    },
    {
      name: "",
      position: "",
    },
  ];

  const users = [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      avatar: "https://i.pravatar.cc/150?img=2",
    },
    {
      id: 3,
      name: "Alex Johnson",
      email: "alex.johnson@example.com",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
    {
      id: 4,
      name: "Sara Lee",
      email: "sara.lee@example.com",
      avatar: "https://i.pravatar.cc/150?img=4",
    },
  ];

  return (
    <div className="max-w-md mx-auto space-y-4">
      <Abc />
      <h1 className="text-xl font-semibold">Users</h1>

      {players.map((player) => (
        <div key={player.id}>
          <p>{player.name}</p>
          <p>{player.position}</p>
        </div>
      ))}

      {users.map((user) => (
        <div
          key={user.id}
          className="flex items-center gap-4 p-4 border rounded-lg"
        >
          <p>{user.name}</p>
          <Avatar>
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>

            <AvatarBadge className="bg-green-600 dark:bg-green-800" />
          </Avatar>

          <div>
            <p className="font-medium">{user.name}</p>
            <p className="text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default User;
