import React, { useState } from "react";
import { Button } from "./ui/button";

const Toogle = () => {
  const [isToggled, setIsToggled] = useState(false);

  const handleToggle = () => {
    setIsToggled((prevState) => !prevState);
  };

  return (
    <div className="border-2 border-amber-600 h-100 rounded-2xl">
      <Button onClick={handleToggle}>{isToggled ? "ON" : "OFF"}</Button>
    </div>
  );
};

export default Toogle;
