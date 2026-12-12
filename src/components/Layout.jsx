import { useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { BookOpen, ClipboardCheck, House, Layers, ListChecks, NotebookPen, Route, Settings } from 'lucide-react';
import { useProgress } from '../store/ProgressContext.jsx';
import UpdateBanner from './UpdateBanner.jsx';
import { dueVocab, openMistakes } from '../lib/analytics.js';
import { toKey } from '../lib/dates.js';
import { currentDay, daysLeft, totalDays } from '../lib/plan.js';

const ICON = { size: 18, strokeWidth: 1.5 };

export default function Layout() {
  const { pathname } = useLocation();
  const { state } = useProgress();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const mistakes = openMistakes(state).length;
  const due = dueVocab(state).length;
  const today = toKey();
  const total = totalDays(state);
  const day = Math.min(total, currentDay(state, today));
  const left = Math.max(0, daysLeft(state, today));

  const study = [
    { to: '/', label: 'Hôm nay', icon: House, end: true },
    { to: '/lo-trinh', label: 'Lộ trình', icon: Route },
    { to: '/thi-thu', label: 'Thi thử', icon: ClipboardCheck },
  ];
  const review = [
    { to: '/so-loi', label: 'Sổ lỗi', icon: NotebookPen, count: mistakes, tone: 'bad' },
    { to: '/tu-vung', label: 'Từ vựng', icon: Layers, count: due },
    { to: '/phieu-ets', label: 'Phiếu ETS', icon: ListChecks },
  ];
  const more = [
    { to: '/tai-lieu', label: 'Tài liệu', icon: BookOpen },
    { to: '/cai-dat', label: 'Cài đặt', icon: Settings },
  ];

  const renderLinks = (items) =>
    items.map(({ to, label, icon: Icon, end, count, tone }) => (
      <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
        <Icon {...ICON} />
        {label}
        {count > 0 && <span className={`nav-count ${tone ?? ''}`}>{count}</span>}
      </NavLink>
    ));

  return (
    <div className="shell">
      <aside className="sidebar">
        <NavLink to="/" className="brand" aria-label="toeic650go, về trang Hôm nay">
          <span className="brand-mark" aria-hidden="true" />
          toeic650go
        </NavLink>
        <nav className="nav" aria-label="Học">
          <div className="nav-label">Học</div>
          {renderLinks(study)}
        </nav>
        <nav className="nav" aria-label="Ôn tập">
          <div className="nav-label">Ôn tập</div>
          {renderLinks(review)}
        </nav>
        <div className="sidebar-foot">
          <nav className="nav" aria-label="Khác">
            {renderLinks(more)}
          </nav>
          <div className="countdown">
            <div className="countdown-row">
              Ngày{' '}
              <b>
                {day}/{total}
              </b>
            </div>
            <div className="bar accent" aria-hidden="true">
              <span style={{ width: `${(day / total) * 100}%` }} />
            </div>
            <div className="countdown-row">
              Còn tới ngày thi <b>{left} ngày</b>
            </div>
          </div>
        </div>
      </aside>

      <div className="main">
        <div className="mobile-top">
          <NavLink to="/" className="brand">
            <span className="brand-mark" aria-hidden="true" />
            toeic650go
          </NavLink>
          <span className="mono muted" style={{ fontSize: 13 }}>
            Ngày {day}/{total}
          </span>
        </div>
        {/* key theo đường dẫn để animation chuyển trang chạy lại mỗi lần đổi trang */}
        <main key={pathname} className="page page-enter">
          <UpdateBanner />
          <Outlet />
        </main>
      </div>

      <nav className="tabbar" aria-label="Điều hướng chính">
        {[study[0], study[1], study[2], review[0], review[1]].map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `tab${isActive ? ' active' : ''}`}>
            <Icon size={20} strokeWidth={1.5} />
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
