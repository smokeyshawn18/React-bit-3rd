import { useEffect, useState } from "react";

export const useDebouncedValue = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // If the value is empty, update immediately and don't start a timer
    // This prevents the 'ghost' search on page load
    if (!value) {
      setDebouncedValue("");
      return;
    }

    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
};
