import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CalendarClock, CalendarPlus } from 'lucide-react';
import ScoreChart from '../components/ScoreChart.jsx';
import DayPlan from '../components/DayPlan.jsx';
import RippleButton from '../components/RippleButton.jsx';
import { useNotify } from '../components/Toast.jsx';
import { useProgress } from '../store/ProgressContext.jsx';
import { DAYS, getDay } from '../content/index.js';
import { roadmapFor } from '../content/roadmap.js';
import { dueVocab, isDayDone, lastStudiedDay, openMistakes, scorePoints, weakTags } from '../lib/analytics.js';
import { formatDate, formatLong, streak, toKey } from '../lib/dates.js';
import { currentDay, daysLeft, extendedExamDate, restartAt, totalDays } from '../lib/plan.js';
import { targetsOf } from '../lib/scoring.js';

export default function Today() {
  const { state, update } = useProgress();
  const navigate = useNavigate();
  const notify = useNotify();
  const today = toKey();
  const total = totalDays(state);
  const dayNo = currentDay(state, today);
  const left = daysLeft(state, today);
  const TARGET = targetsOf(state).total;

  // Ngày nên học: bài của hôm nay nếu đã có và chưa xong, không thì ngày gần nhất còn dở
  const isDone = (d) => isDayDone(state, d);
  const todayDay = getDay(dayNo);
  const unfinished = DAYS.find((d) => d.day <= dayNo && !isDone(d));
  const focus = (todayDay && !isDone(todayDay) ? todayDay : unfinished) ?? todayDay ?? DAYS[DAYS.length - 1];
  const points = scorePoints(state);
  const latest = points[points.length - 1];
  const weak = weakTags(state).slice(0, 6);
  const maxWeak = weak[0]?.count ?? 1;
  const mistakes = openMistakes(state).length;
  const due = dueVocab(state).length;
  const run = streak(state.studyLog, today);
  const plan = roadmapFor(Math.min(dayNo, total), total);
  const boost = dayNo > 30 && dayNo <= total;

  const extend = (n) => {
    const examDate = extendedExamDate(state, n, today);
    update({ examDate });
    notify(`Đã dời ngày thi sang ${formatDate(examDate)}. Lộ trình có thêm vòng tăng cường`);
  };

  // Nghỉ vài hôm: lịch đã sang Ngày 4 mà mới học tới Ngày 1
  const last = lastStudiedDay(state);
  const lastDone = last ? isDayDone(state, getDay(last)) : true;
  const skipped = last > 0 && dayNo > last + 1;
  const resume = (n) => {
    const next = restartAt(state, n, today);
    update(next);
    notify(`Hôm nay là Ngày ${n}. Ngày thi dời sang ${formatDate(next.examDate)}`);
  };

  const dayState = (n) => {
    const d = getDay(n);
    if (d && isDone(d)) return 'done';
    if (state.days[n]?.opened) return 'started';
    return '';
  };

  let desc;
  if (!latest) desc = 'Bắt đầu bằng bài test chẩn đoán 60 câu để có điểm xuất phát.';
  else if (latest.total >= TARGET)
    desc = `Điểm ước lượng ${latest.total} đã chạm mục tiêu. Giữ nhịp và ôn Sổ lỗi để chắc điểm.`;
  else desc = `Còn ${TARGET - latest.total} điểm nữa để đạt ${TARGET}. Học xong bài hôm nay rồi chữa câu sai.`;

  const examPassed = left < 0;
  const behind = latest && latest.total < TARGET && left >= 0 && left <= 7;

  return (
    <>
      <section className="hero rise">
        <div className="hero-top">
          <div className="hero-text">
            <div className="hero-eyebrow">
              {formatLong(today)}
              {boost && <span className="hero-chip">Vòng tăng cường</span>}
            </div>
            <h1 className="hero-title">
              Ngày {Math.min(dayNo, total)} trên {total}
            </h1>
            <p className="hero-desc">{desc}</p>
          </div>
          <div className="hero-score" aria-live="polite">
            {latest ? (
              <>
                <span key={latest.total} className="hero-score-num bump">
                  {latest.total}
                </span>
                <span className="hero-score-label">
                  điểm ước lượng · L {latest.l} · R {latest.r}
                </span>
              </>
            ) : (
              <span className="hero-score-label">Chưa có điểm</span>
            )}
          </div>
        </div>

        <ol className="hero-days" aria-label={`Tiến độ ${total} ngày`} style={{ '--n': total }}>
          {Array.from({ length: total }, (_, i) => {
            const n = i + 1;
            const r = roadmapFor(n, total);
            const cls = [
              'hero-day',
              dayState(n),
              n === dayNo ? 'today' : '',
              r?.milestone ? 'milestone' : '',
              n > 30 ? 'boost' : '',
            ];
            return <li key={n} className={cls.join(' ')} title={`Ngày ${n}: ${r?.title ?? ''}`} />;
          })}
        </ol>

        <div className="hero-actions">
          {focus && (
            <RippleButton className="btn-accent btn-lg" onClick={() => navigate(`/ngay/${focus.day}`)}>
              Vào bài Ngày {focus.day}
              <ArrowRight size={16} strokeWidth={1.5} />
            </RippleButton>
          )}
          <Link to="/lo-trinh" className="btn btn-lg btn-on-dark">
            Xem lộ trình
          </Link>
        </div>
      </section>

      {skipped && (
        <section className="notice rise" style={{ '--i': 1 }}>
          <CalendarClock size={20} strokeWidth={1.5} className="notice-icon" />
          <div className="notice-text">
            <div className="card-title">
              Lịch đang ở Ngày {dayNo}, bạn mới học tới Ngày {last}
            </div>
            <p className="secondary">
              Học tiếp đúng thứ tự thay vì nhảy cóc. Lộ trình và ngày thi dời theo số ngày đã nghỉ.
              {!lastDone && ` Ngày ${last} còn bước chưa đánh dấu, bạn có thể làm nốt hoặc sang ngày mới.`}
            </p>
          </div>
          <div className="btn-row">
            <button className="btn btn-accent" onClick={() => resume(last + 1)}>
              Hôm nay học Ngày {last + 1}
            </button>
            {!lastDone && (
              <button className="btn" onClick={() => resume(last)}>
                Làm nốt Ngày {last}
              </button>
            )}
          </div>
        </section>
      )}

      {(examPassed || behind) && (
        <section className="notice rise" style={{ '--i': 1 }}>
          <CalendarPlus size={20} strokeWidth={1.5} className="notice-icon" />
          <div className="notice-text">
            <div className="card-title">
              {examPassed ? 'Ngày thi đã qua' : `Còn ${left} ngày, thiếu ${TARGET - latest.total} điểm`}
            </div>
            <p className="secondary">
              {examPassed
                ? 'Nếu bạn chưa thi hoặc muốn thi lại, đặt ngày thi mới. Lộ trình sẽ có thêm vòng tăng cường theo Sổ lỗi.'
                : 'Nếu chưa chắc đạt 650, dời ngày thi để có thêm vòng tăng cường: mỗi ngày ôn đúng chủ điểm còn sai, thi thử mỗi tuần.'}
            </p>
          </div>
          <div className="btn-row">
            <button className="btn btn-accent" onClick={() => extend(14)}>
              Dời thêm 14 ngày
            </button>
            {!examPassed && (
              <button className="btn" onClick={() => extend(7)}>
                Dời thêm 7 ngày
              </button>
            )}
          </div>
        </section>
      )}

      <section className="card chart-card rise" style={{ '--i': 2 }}>
        <div className="chart-head">
          <div>
            <div className="card-title">Đường lên {TARGET}</div>
            <p className="muted chart-sub">
              Điểm ước lượng sau mỗi bài test và đề ETS đã chấm. Nét đứt là kế hoạch tới ngày thi.
            </p>
          </div>
          <div className="chart-legend">
            <span>
              <i className="lg-actual" /> Điểm của bạn
            </span>
            <span>
              <i className="lg-plan" /> Kế hoạch
            </span>
            <span>
              <i className="lg-target" /> Mục tiêu
            </span>
          </div>
        </div>
        <ScoreChart points={points} today={dayNo} total={total} target={TARGET} />
      </section>

      <section className="stats">
        <Stat
          i={3}
          tone="bad"
          label="Câu sai cần ôn"
          value={mistakes}
          note={mistakes ? 'chưa thuộc' : 'Sổ lỗi đang trống'}
          to="/so-loi"
        />
        <Stat i={4} tone="read" label="Từ đến hạn ôn" value={due} note="thẻ hôm nay" to="/tu-vung" />
        <Stat i={5} tone="hl" label="Chuỗi ngày học" value={run} note={run ? 'ngày liên tiếp' : 'bắt đầu hôm nay'} />
        <Stat
          i={6}
          tone="listen"
          label="Còn tới ngày thi"
          value={Math.max(0, left)}
          note={formatDate(state.examDate)}
          to="/cai-dat"
        />
      </section>

      <section className="split">
        <div className="card rise" style={{ '--i': 6 }}>
          <div className="card-head">
            <div>
              <div className="eyebrow">Ngày {focus.day}</div>
              <div className="card-title">{focus.title}</div>
            </div>
            <Link to={`/ngay/${focus.day}`} className="btn btn-sm">
              Mở bài
            </Link>
          </div>
          <DayPlan day={focus} />
          {!getDay(dayNo) && plan && (
            <p className="muted plan-note">
              Bài Ngày {dayNo} ({plan.title}) sẽ mở sau khi gia sư xem Sổ lỗi của bạn. Trong lúc chờ, hoàn thành các
              ngày trước và ôn câu sai.
            </p>
          )}
        </div>

        <div className="card rise" style={{ '--i': 6 }}>
          <div className="card-head">
            <div className="card-title">Chủ điểm hay sai</div>
            {weak.length > 0 && (
              <Link to="/so-loi" className="small-link">
                Mở Sổ lỗi
              </Link>
            )}
          </div>
          {weak.length ? (
            <ul className="rank">
              {weak.map((w, i) => (
                <li key={w.tag}>
                  <span>{w.name}</span>
                  <span className="mono">{w.count}</span>
                  <div className={`bar ${i === 0 ? 'bad' : ''}`}>
                    <span style={{ width: `${(w.count / maxWeak) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted">Làm bài test để thấy chủ điểm nào cần ôn trước.</p>
          )}
        </div>
      </section>
    </>
  );
}

function Stat({ label, value, note, to, i, tone }) {
  const body = (
    <>
      <div className="stat-label">{label}</div>
      <div className="stat-value mono">
        <span key={value} className="bump">
          {value}
        </span>
      </div>
      <div className="stat-note">{note}</div>
    </>
  );
  const cls = `card stat stat-${tone} rise`;
  return to ? (
    <Link to={to} className={`${cls} is-link`} style={{ '--i': i }}>
      {body}
    </Link>
  ) : (
    <div className={cls} style={{ '--i': i }}>
      {body}
    </div>
  );
}
