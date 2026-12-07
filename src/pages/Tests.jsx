import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { roadmapFor } from '../content/roadmap.js';
import { totalDays } from '../lib/plan.js';
import { SETS } from '../content/index.js';
import { useProgress } from '../store/ProgressContext.jsx';
import { formatClock, formatDate } from '../lib/dates.js';

const KIND = { diagnostic: 'Chẩn đoán', practice: 'Luyện tập', mock: 'Thi thử', review: 'Ôn câu sai' };

export default function Tests() {
  const { state } = useProgress();
  const tests = Object.values(SETS).filter((s) => s.kind === 'diagnostic' || s.kind === 'mock');
  const total = totalDays(state);
  const milestones = Array.from({ length: total - 1 }, (_, i) => roadmapFor(i + 1, total)).filter((r) => r.milestone);
  const history = [...state.attempts].reverse();

  return (
    <>
      <PageHeader
        title="Thi thử"
        desc="Bài test có tính giờ và quy đổi điểm ước lượng. Phần nghe chỉ phát một lần giống phòng thi."
        actions={
          <Link to="/phieu-ets" className="btn">
            Chấm đề sách ETS
          </Link>
        }
      />

      <section className="test-grid">
        {tests.map((s, i) => {
          const done = state.attempts.filter((a) => a.setId === s.id);
          const last = done[done.length - 1];
          return (
            <Link key={s.id} to={`/lam-bai/${s.id}`} className="card test-card is-link rise" style={{ '--i': i }}>
              <span className="tag accent">{KIND[s.kind]}</span>
              <div className="card-title">{s.title}</div>
              <p className="muted mono">
                Ngày {s.day} · {s.total} câu · {s.minutes}′
              </p>
              <p className="test-score">
                {last?.est?.total ? (
                  <>
                    <b className="mono">{last.est.total}</b> <span className="muted">lần gần nhất</span>
                  </>
                ) : (
                  <span className="muted">Chưa làm</span>
                )}
              </p>
              <ArrowRight size={16} strokeWidth={1.5} className="test-arrow" />
            </Link>
          );
        })}
        {milestones
          .filter((m) => !tests.some((t) => t.day === m.day))
          .map((m, i) => (
            <div key={m.day} className="card test-card locked rise" style={{ '--i': tests.length + i }}>
              <span className="tag">Ngày {m.day}</span>
              <div className="card-title">{m.title}</div>
              <p className="muted">Mở vào ngày {m.day}</p>
            </div>
          ))}
      </section>

      <section className="section">
        <h2 className="section-title">Lịch sử làm bài</h2>
        {history.length ? (
          <div className="card table-wrap flush">
            <table className="table">
              <thead>
                <tr>
                  <th>Ngày</th>
                  <th>Bài</th>
                  <th className="r">Đúng</th>
                  <th className="r">L</th>
                  <th className="r">R</th>
                  <th className="r">Tổng</th>
                  <th className="r">Thời gian</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {history.map((a) => (
                  <tr key={a.id}>
                    <td className="mono">{formatDate(a.date)}</td>
                    <td>
                      {a.title} <span className="muted">· {KIND[a.kind]}</span>
                    </td>
                    <td className="r mono">
                      {a.correct}/{a.total}
                    </td>
                    <td className="r mono">{a.est?.l ?? '–'}</td>
                    <td className="r mono">{a.est?.r ?? '–'}</td>
                    <td className="r mono">
                      <b>{a.est?.total ?? '–'}</b>
                    </td>
                    <td className="r mono muted">{a.durationSec ? formatClock(a.durationSec) : '–'}</td>
                    <td className="r">
                      {a.setId !== 'on-loi' && (
                        <Link to={`/lam-bai/${a.setId}?xem=${a.id}`} className="small-link">
                          Xem lại
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card">
            <EmptyState
              title="Chưa có bài nào"
              action={
                <Link to="/lam-bai/d01-diagnostic" className="btn btn-primary">
                  Làm test chẩn đoán
                </Link>
              }
            >
              Điểm của từng lần làm bài sẽ hiện ở đây và trên biểu đồ ở trang Hôm nay.
            </EmptyState>
          </div>
        )}
      </section>
    </>
  );
}
