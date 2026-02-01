// contexts/AuthContext.js - FIXED
import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === "test@test.com" && password === "123") {
          const fakeUser = { id: "1", name: "John Doe", email };
          setUser(fakeUser);
          localStorage.setItem("user", JSON.stringify(fakeUser));
          resolve(fakeUser);
        } else {
          reject(new Error("Invalid credentials"));
        }
      }, 1000);
    });
  };

  const register = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          const fakeUser = { id: "1", name: "John Doe", email };
          setUser(fakeUser);
          localStorage.setItem("user", JSON.stringify(fakeUser));
          resolve(fakeUser);
        } else {
          reject(new Error("Invalid registration"));
        }
      }, 1000);
    });
  };

  const isAdmin = () => {};

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, isAdmin }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
