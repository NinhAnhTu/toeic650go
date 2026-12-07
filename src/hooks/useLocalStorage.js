import { useEffect, useState } from 'react';

// Giống useState nhưng tự lưu vào localStorage (mượn từ bai-tap-react-2)
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      if (value === undefined) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Trình duyệt chặn localStorage: bỏ qua
    }
  }, [key, value]);

  return [value, setValue];
}
