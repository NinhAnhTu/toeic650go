import { Link } from 'react-router-dom';
import { CalendarPlus, ChevronRight, Lock } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { roadmapFor, weeksFor } from '../content/roadmap.js';
import { getDay } from '../content/index.js';
import { useProgress } from '../store/ProgressContext.jsx';
import { formatDate, toKey } from '../lib/dates.js';
import { currentDay, dateOfDay, totalDays } from '../lib/plan.js';

export default function Roadmap() {
  const { state } = useProgress();
  const total = totalDays(state);
  const today = currentDay(state, toKey());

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
        eyebrow={`Bắt đầu ${formatDate(state.startDate)}, thi ${formatDate(state.examDate)}`}
        title={`Lộ trình ${total} ngày`}
        desc="Mục tiêu Listening 350 và Reading 300, mỗi ngày khoảng 2,5 giờ. Bài của ngày mới được soạn theo Sổ lỗi của bạn. Dời ngày thi trong Cài đặt thì lộ trình tự thêm vòng tăng cường."
        actions={
          <Link to="/cai-dat" className="btn">
            <CalendarPlus size={16} strokeWidth={1.5} />
            Đổi ngày thi
          </Link>
        }
      />
      <div className="weeks">
        {weeksFor(total).map((w) => (
          <section key={w.week} className={`week ${w.boost ? 'boost' : ''}`}>
            <div className="week-head">
              <div className="week-no">Tuần {w.week}</div>
              <h2 className="section-title">{w.title}</h2>
              <p className="muted">{w.note}</p>
            </div>
            <ol className="card day-list">
              {Array.from({ length: w.to - w.from + 1 }, (_, i) => roadmapFor(w.from + i, total)).map((r, i) => {
                const s = status(r.day);
                const isToday = r.day === today;
                const row = (
                  <>
                    <span className="mono day-no">{String(r.day).padStart(2, '0')}</span>
                    <span className={`day-dot ${s.kind}`} aria-hidden="true" />
                    <span className="day-text">
                      <span className="day-title">
                        {getDay(r.day)?.title ?? r.title}
                        {isToday && <span className="tag hl">Hôm nay</span>}
                        {r.milestone && <span className="tag read">Mốc</span>}
                      </span>
                      <span className="muted day-focus">
                        {r.focus}, {formatDate(dateOfDay(state, r.day))}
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
