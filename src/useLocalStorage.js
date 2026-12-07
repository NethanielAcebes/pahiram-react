import { useState, useEffect } from "react";

// Works like useState, but the value is also saved in the browser (localStorage)
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Every time the value changes, save it
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full or blocked: the app still works, it just won't be saved
    }
  }, [key, value]);

  return [value, setValue];
}