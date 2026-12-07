import { Link } from 'react-router-dom';
import { ChevronRight, Lock } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { ROADMAP, WEEKS } from '../content/roadmap.js';
import { getDay } from '../content/index.js';
import { useProgress } from '../store/ProgressContext.jsx';
import { addDays, dayNumber, formatDate, toKey } from '../lib/dates.js';

export default function Roadmap() {
  const { state } = useProgress();
  const today = Math.min(30, Math.max(1, dayNumber(state.startDate, toKey())));

  const status = (n) => {
    const day = getDay(n);
    if (!day) return { kind: 'locked' };
    const d = state.days[n] ?? {};
    const doneSteps = day.plan.filter((p) => d[p.step]).length;
    if (doneSteps === day.plan.length) return { kind: 'done', doneSteps, total: day.plan.length };
    return { kind: d.opened ? 'started' : 'open', doneSteps, total: day.plan.length };
  };

  return (
    <>
      <PageHeader
        eyebrow={`Bắt đầu ${formatDate(state.startDate)} · thi ${formatDate(state.examDate)}`}
        title="Lộ trình 30 ngày"
        desc="Mục tiêu Listening 350 và Reading 300. Mỗi ngày khoảng 2,5 giờ. Bài của ngày mới được soạn theo Sổ lỗi của bạn."
      />
      <div className="weeks">
        {WEEKS.map((w) => (
          <section key={w.week} className="week">
            <div className="week-head">
              <div className="eyebrow">Tuần {w.week}</div>
              <h2 className="section-title">{w.title}</h2>
              <p className="muted">{w.note}</p>
            </div>
            <ol className="card day-list">
              {ROADMAP.filter((r) => r.day >= w.from && r.day <= w.to).map((r, i) => {
                const s = status(r.day);
                const isToday = r.day === today;
                const row = (
                  <>
                    <span className="mono day-no">{String(r.day).padStart(2, '0')}</span>
                    <span className={`day-dot ${s.kind}`} aria-hidden="true" />
                    <span className="day-text">
                      <span className="day-title">
                        {r.title}
                        {isToday && <span className="tag accent">Hôm nay</span>}
                        {r.milestone && <span className="tag">Mốc</span>}
                      </span>
                      <span className="muted day-focus">
                        {r.focus} · <span className="mono">{formatDate(addDays(state.startDate, r.day - 1))}</span>
                      </span>
                    </span>
                    <span className="day-state muted">
                      {s.kind === 'locked' ? (
                        <>
                          <Lock size={14} strokeWidth={1.5} /> Sắp mở
                        </>
                      ) : (
                        <>
                          <span className="mono">
                            {s.doneSteps}/{s.total}
                          </span>
                          <ChevronRight size={16} strokeWidth={1.5} />
                        </>
                      )}
                    </span>
                  </>
                );
                return (
                  <li key={r.day} className="rise" style={{ '--i': i }}>
                    {s.kind === 'locked' ? (
                      <div className={`day-row locked ${isToday ? 'today' : ''}`}>{row}</div>
                    ) : (
                      <Link to={`/ngay/${r.day}`} className={`day-row ${isToday ? 'today' : ''}`}>
                        {row}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </>
  );
}
