import { useState, useEffect } from "react";

// My own custom hook. It works like useState, but the value is also saved in
// the browser (localStorage), so it's still there after a refresh.
export function useLocalStorage(key, initialValue) {
  // start with what was saved before. If nothing, use the starting value
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // every time the value changes, save it again
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage is full or blocked: the app still works, it just won't be saved
    }
  }, [key, value]);

  return [value, setValue];
}