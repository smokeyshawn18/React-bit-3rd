import { ThemeContext } from "@/context/ThemeContext";
import React, { useContext } from "react";

const Home = () => {
  const { theme } = useContext(ThemeContext);
  return <div>Current Theme : {theme}</div>;
};

export default Home;
