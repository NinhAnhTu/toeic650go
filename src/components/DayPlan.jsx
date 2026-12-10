import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Bubble from './Bubble.jsx';
import { useProgress } from '../store/ProgressContext.jsx';

// Danh sách bước học trong ngày. Bước làm bài tự đánh dấu khi nộp; các bước khác bấm vào ô tròn.
export default function DayPlan({ day, compact }) {
  const { state, markStep } = useProgress();
  const done = state.days[day.day] ?? {};
  const firstSet = day.sets?.find((s) => s.kind === 'diagnostic' || s.kind === 'mock') ?? day.sets?.[0];
  const practiceSet = day.sets?.find((s) => s.kind === 'practice');

  // Bước có set riêng (ví dụ Part 1 của Ngày 2) mở đúng bộ đề đó và tự đánh dấu khi nộp
  const linkFor = (p) => {
    if (p.set) return `/lam-bai/${p.set}`;
    const step = p.step;
    if (step === 'test') return firstSet && `/lam-bai/${firstSet.id}`;
    if (step === 'practice') return practiceSet && `/lam-bai/${practiceSet.id}`;
    if (step === 'lesson') return `/ngay/${day.day}#bai-hoc`;
    if (step === 'vocab') return '/tu-vung';
    if (step === 'review') return '/so-loi';
    return null;
  };
  const auto = (p) => Boolean(p.set) || p.step === 'test' || p.step === 'practice';

  return (
    <ol className={`plan ${compact ? 'compact' : ''}`}>
      {day.plan.map((p, i) => {
        const isDone = Boolean(done[p.step]);
        const to = linkFor(p);
        return (
          <li key={p.step} className={`plan-row ${isDone ? 'done' : ''}`} style={{ '--i': i }}>
            {auto(p) ? (
              <span className="plan-check" title={isDone ? 'Đã xong' : 'Tự đánh dấu khi nộp bài'}>
                <Bubble label={i + 1} state={isDone ? 'filled' : 'empty'} size="sm" />
              </span>
            ) : (
              <button
                type="button"
                className="plan-check"
                onClick={() => markStep(day.day, p.step, !isDone)}
                aria-label={isDone ? `Bỏ đánh dấu ${p.label}` : `Đánh dấu xong ${p.label}`}
              >
                <Bubble label={i + 1} state={isDone ? 'filled' : 'empty'} size="sm" />
              </button>
            )}
            <span className="plan-label">{p.label}</span>
            <span className="plan-min mono">{p.minutes}′</span>
            {to ? (
              <Link to={to} className="plan-go" aria-label={`Mở: ${p.label}`}>
                <ChevronRight size={16} strokeWidth={1.5} />
              </Link>
            ) : (
              <span />
            )}
          </li>
        );
      })}
    </ol>
  );
}
