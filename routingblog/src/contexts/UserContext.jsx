import { createContext, useContext, useState } from "react";

// create context
export const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const isAdmin = () => {
    return user && user.role === "Admin";
  };

  const login = () => {
    setUser({
      name: "Shudarsan",
      role: "Admin",
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, login, logout, isAdmin }}>
      {children}
    </UserContext.Provider>
  );
};
