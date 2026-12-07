import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import ScoreChart from '../components/ScoreChart.jsx';
import DayPlan from '../components/DayPlan.jsx';
import RippleButton from '../components/RippleButton.jsx';
import { useProgress } from '../store/ProgressContext.jsx';
import { DAYS, getDay, roadmapOf } from '../content/index.js';
import { dueVocab, openMistakes, scorePoints, weakTags } from '../lib/analytics.js';
import { dayNumber, diffDays, formatLong, streak, toKey } from '../lib/dates.js';
import { TARGET } from '../lib/scoring.js';


export default function Today() {
  const { state } = useProgress();
  const navigate = useNavigate();
  const today = toKey();
  const dayNo = Math.min(30, Math.max(1, dayNumber(state.startDate, today)));

  // Ngày nên học: ngày đầu tiên đã có nội dung mà chưa xong, không vượt quá hôm nay
  const unfinished = DAYS.find((d) => d.day <= dayNo && !d.plan.every((p) => state.days[d.day]?.[p.step]));
  const focus = unfinished ?? getDay(dayNo) ?? DAYS[DAYS.length - 1];
  const points = scorePoints(state);
  const latest = points[points.length - 1];
  const weak = weakTags(state).slice(0, 6);
  const maxWeak = weak[0]?.count ?? 1;
  const mistakes = openMistakes(state).length;
  const due = dueVocab(state).length;
  const left = Math.max(0, diffDays(today, state.examDate));
  const run = streak(state.studyLog, today);
  const contentLagging = !getDay(dayNo);

  return (
    <>
      <PageHeader
        eyebrow={formatLong(today)}
        title={`Ngày ${dayNo} trên 30`}
        desc={
          latest
            ? latest.total >= TARGET
              ? `Điểm ước lượng ${latest.total} đã chạm mục tiêu. Giữ nhịp và ôn Sổ lỗi để chắc điểm.`
              : `Còn ${TARGET - latest.total} điểm nữa để đạt ${TARGET}. Học xong bài hôm nay rồi chữa câu sai.`
            : 'Bắt đầu bằng bài test chẩn đoán 60 câu để có điểm xuất phát.'
        }
        actions={
          focus && (
            <RippleButton className="btn-primary btn-lg" onClick={() => navigate(`/ngay/${focus.day}`)}>
              Vào bài Ngày {focus.day}
              <ArrowRight size={16} strokeWidth={1.5} />
            </RippleButton>
          )
        }
      />

      <section className="card chart-card rise">
        <div className="chart-head">
          <div>
            <div className="card-title">Đường lên {TARGET}</div>
            <p className="muted chart-sub">Điểm ước lượng sau mỗi bài test và đề ETS đã chấm. Nét đứt là kế hoạch.</p>
          </div>
          {latest ? (
            <div className="chart-figure">
              <span key={latest.total} className="bump mono">
                {latest.total}
              </span>
              <span className="muted">
                L <b className="mono">{latest.l}</b> · R <b className="mono">{latest.r}</b>
              </span>
            </div>
          ) : (
            <div className="chart-figure empty-figure">
              <span className="muted">Chưa có điểm</span>
            </div>
          )}
        </div>
        <ScoreChart points={points} today={dayNo} />
      </section>

      <section className="stats">
        <Stat i={1} label="Câu sai cần ôn" value={mistakes} note={mistakes ? 'chưa thuộc' : 'sạch Sổ lỗi'} to="/so-loi" />
        <Stat i={2} label="Từ đến hạn ôn" value={due} note="thẻ hôm nay" to="/tu-vung" />
        <Stat i={3} label="Chuỗi ngày học" value={run} note={run ? 'ngày liên tiếp' : 'bắt đầu hôm nay'} />
        <Stat i={4} label="Còn tới ngày thi" value={left} note="ngày" to="/cai-dat" />
      </section>

      <section className="split">
        <div className="card rise" style={{ '--i': 2 }}>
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
          {contentLagging && (
            <p className="muted plan-note">
              Nội dung Ngày {dayNo} ({roadmapOf(dayNo)?.title}) sẽ mở sau buổi học với gia sư. Trong lúc chờ, hoàn thành các ngày trước và ôn Sổ lỗi.
            </p>
          )}
        </div>

        <div className="card rise" style={{ '--i': 3 }}>
          <div className="card-head">
            <div className="card-title">Chủ điểm hay sai</div>
            {weak.length > 0 && (
              <Link to="/so-loi" className="muted small-link">
                Sổ lỗi
              </Link>
            )}
          </div>
          {weak.length ? (
            <ul className="rank">
              {weak.map((w, i) => (
                <li key={w.tag}>
                  <span>{w.name}</span>
                  <span className="mono">{w.count}</span>
                  <div className={`bar ${i === 0 ? 'accent' : ''}`}>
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

function Stat({ label, value, note, to, i }) {
  const body = (
    <>
      <div className="stat-label">{label}</div>
      <div className="stat-value mono">
        <span key={value} className="bump">
          {value}
        </span>
      </div>
      <div className="stat-note muted">{note}</div>
    </>
  );
  return to ? (
    <Link to={to} className="card stat rise is-link" style={{ '--i': i }}>
      {body}
    </Link>
  ) : (
    <div className="card stat rise" style={{ '--i': i }}>
      {body}
    </div>
  );
}
