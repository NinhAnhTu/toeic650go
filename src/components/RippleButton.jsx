import { useState } from 'react';

// Nút có hiệu ứng gợn sóng tại điểm bấm (mượn từ bai-tap-react-2)
export default function RippleButton({ children, className = '', onClick, type = 'button', ...props }) {
  const [ripples, setRipples] = useState([]);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const ripple = {
      id: Date.now() + Math.random(),
      size,
      x: e.clientX - rect.left - size / 2,
      y: e.clientY - rect.top - size / 2,
    };
    setRipples((prev) => [...prev, ripple]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== ripple.id)), 600);
    onClick?.(e);
  };

  return (
    <button type={type} className={`btn ${className}`} onClick={handleClick} {...props}>
      {children}
      {ripples.map((r) => (
        <span key={r.id} className="ripple" style={{ width: r.size, height: r.size, left: r.x, top: r.y }} />
      ))}
    </button>
  );
}
