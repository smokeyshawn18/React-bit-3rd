// components/Loader.jsx
import React from "react";
import { Loader2 } from "lucide-react";

const Loader = () => {
  return (
    <div className="flex justify-center mt-6">
      <Loader2 className="animate-spin text-blue-500" size={32} />
    </div>
  );
};

// Prevents re-renders (has no props that could change)
export default React.memo(Loader);
