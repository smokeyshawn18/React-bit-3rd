import { useState, useEffect } from "react";

export default function LifecycleDemo() {
  const [count, setCount] = useState(0);

  // ---------------- Mounting ----------------
  useEffect(() => {
    console.log("Component mounted!");

    // ---------------- Unmounting ----------------
    return () => {
      console.log("Component will unmount!");
    };
  }, []); // empty array -> run once

  // ---------------- Updating ----------------
  useEffect(() => {
    console.log("Count changed:", count);
  }, [count]); // run whenever 'count' changes

  return (
    <div className="p-4 bg-slate-800 text-white rounded-lg">
      <h2 className="text-xl font-bold mb-2">Functional Lifecycle Demo</h2>
      <p>Count: {count}</p>
      <button
        onClick={() => setCount(count + 1)}
        className="px-4 py-2 bg-sky-500 rounded hover:bg-sky-600 mt-2"
      >
        Increment
      </button>
    </div>
  );
}
