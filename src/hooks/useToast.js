import { useCallback, useEffect, useRef, useState } from 'react';

// Thông báo nhỏ tự ẩn sau `duration` ms (mượn từ bai-tap-react-2)
export default function useToast(duration = 2600) {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  const show = useCallback(
    (message, type = 'success') => {
      clearTimeout(timer.current);
      setToast({ id: Date.now(), message, type });
      timer.current = setTimeout(() => setToast(null), duration);
    },
    [duration]
  );

  useEffect(() => () => clearTimeout(timer.current), []);

  return [toast, show];
}
