import React from "react";

const Button = ({ name, color = "blue", onClick, type = "button" }) => {
  const colors = {
    red: "bg-red-500 hover:bg-red-600",
    blue: "bg-blue-500 hover:bg-blue-600",
    green: "bg-green-500 hover:bg-green-600",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${colors[color]} text-white px-4 py-2 rounded`}
    >
      {name}
    </button>
  );
};

export default Button;
