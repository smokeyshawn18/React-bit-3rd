import React from "react";
import { Route, Routes } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import HomeSection from "./components/HomeSection";
import NotFound from "./components/NotFound";

const AppRoute = () => {
  return (
    <Routes>
      <Route path="/" element={<div>THis is home</div>} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoute;
