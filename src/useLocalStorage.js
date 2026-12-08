import { useState, useEffect } from "react";

// This is my own hook. It works like useState, but it also saves the value in the browser.
// That way, the data is still there after you refresh the page.
export function useLocalStorage(key, initialValue) {
  // When the app starts, it looks for saved data first. If there is none, it uses the starting value.
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // Every time the value changes, this saves the new value.
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // If saving fails, the app still works. The data just won't be saved.
    }
  }, [key, value]);

  return [value, setValue];
}