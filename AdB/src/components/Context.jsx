import { createContext } from "react";

// Create user context
export const UserContext = createContext({
  user: null,
  login: () => {},
  logout: () => {},
});

// Provide user context
<UserContext.Provider value={{ user, login, logout }}>
  <App />
</UserContext.Provider>;

// Consume user context
const { user, login, logout } = useContext(UserContext);

{
  user ? <p>Welcome, {user.name}</p> : <button onClick={login}>Login</button>;
}
