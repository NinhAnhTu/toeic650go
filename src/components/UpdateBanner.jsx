import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';

/*
  Mỗi ngày repo có thêm bài mới, nhưng GitHub Pages và trình duyệt trong app chat giữ trang cũ một lúc.
  Bản build nằm trong tên file assets/index-xxxx.js: tải lại index.html (không cache) để so tên file đó,
  khác thì báo có bản mới.
*/
const CHECK_EVERY = 5 * 60 * 1000;
const scriptOf = (html) => html.match(/assets\/index-[\w-]+\.js/)?.[0] ?? null;

export default function UpdateBanner() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!import.meta.env.PROD) return undefined;
    const current = scriptOf(document.documentElement.innerHTML);
    if (!current) return undefined;
    let stopped = false;

    const check = async () => {
      if (stopped || document.visibilityState === 'hidden') return;
      try {
        const res = await fetch(`${import.meta.env.BASE_URL}index.html?v=${Date.now()}`, { cache: 'no-store' });
        const latest = scriptOf(await res.text());
        if (latest && latest !== current) setReady(true);
      } catch {
        // mất mạng thì thôi, lần sau kiểm tra lại
      }
    };

    check();
    const timer = setInterval(check, CHECK_EVERY);
    document.addEventListener('visibilitychange', check);
    return () => {
      stopped = true;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', check);
    };
  }, []);

  if (!ready) return null;
  return (
    <div className="update-banner rise" role="status">
      <span>Có bài mới. Tải lại để mở.</span>
      <button type="button" className="btn btn-sm btn-accent" onClick={() => window.location.reload()}>
        <RefreshCw size={14} strokeWidth={1.5} />
        Tải lại
      </button>
    </div>
  );
}
