import { useEffect } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { Check, Lock, Volume2 } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import DayPlan from '../components/DayPlan.jsx';
import { getDay, getSet } from '../content/index.js';
import { roadmapFor } from '../content/roadmap.js';
import { totalDays } from '../lib/plan.js';
import { useProgress } from '../store/ProgressContext.jsx';
import useSpeech from '../hooks/useSpeech.js';
import { formatClock, formatDate } from '../lib/dates.js';

const KIND = { diagnostic: 'Test chẩn đoán', practice: 'Luyện tập', mock: 'Thi thử' };

export default function Day() {
  const n = Number(useParams().n);
  const day = getDay(n);
  const { hash } = useLocation();
  const { state, openDay, markStep } = useProgress();
  // File nội dung của ngày có thể tự đặt tiêu đề; ngày ngoài lộ trình vẫn mở được nếu có file
  const plan =
    roadmapFor(n, totalDays(state)) ?? (day ? { day: n, title: day.title, focus: day.focus ?? 'Bài thêm' } : null);
  const speech = useSpeech(state.settings);

  useEffect(() => {
    if (day) openDay(n);
  }, [day, n, openDay]);

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  if (!plan) return <Navigate to="/lo-trinh" replace />;

  if (!day) {
    return (
      <>
        <PageHeader
          back={{ to: '/lo-trinh', label: 'Lộ trình' }}
          eyebrow={`Ngày ${n} · ${plan.focus}`}
          title={plan.title}
        />
        <div className="card locked">
          <Lock size={18} strokeWidth={1.5} className="muted" />
          <div>
            <div className="card-title">Chưa mở</div>
            <p className="secondary">
              Bài của ngày này được soạn sau khi gia sư xem Sổ lỗi của bạn, để đúng chỗ bạn còn yếu. Hãy hoàn thành các
              ngày trước rồi gửi báo cáo. Nếu gia sư vừa báo đã có bài, kéo trang xuống hoặc bấm tải lại.
            </p>
          </div>
        </div>
      </>
    );
  }

  const done = state.days[n] ?? {};

  return (
    <>
      <PageHeader
        back={{ to: '/lo-trinh', label: 'Lộ trình' }}
        eyebrow={`Ngày ${n} · ${day.focus ?? plan.focus}`}
        title={day.title}
        desc={day.summary}
      />

      <div className="day-top">
        <section className="card rise">
          <div className="card-head">
            <div className="card-title">Kế hoạch hôm nay</div>
            <span className="muted mono">{day.plan.reduce((s, p) => s + p.minutes, 0)} phút</span>
          </div>
          <DayPlan day={day} />
        </section>

        <section className="sets">
          {day.sets.map((s, i) => (
            <SetCard key={s.id} setId={s.id} i={i} />
          ))}
        </section>
      </div>

      <section className="section" id="bai-hoc">
        <div className="section-head">
          <div>
            <div className="eyebrow">Bài học</div>
            <h2 className="section-title">{day.lesson.title}</h2>
          </div>
          <button
            className={`btn btn-sm ${done.lesson ? '' : 'btn-accent'}`}
            onClick={() => markStep(n, 'lesson', !done.lesson)}
          >
            {done.lesson && <Check size={14} strokeWidth={1.5} />}
            {done.lesson ? 'Đã học xong' : 'Đánh dấu đã học'}
          </button>
        </div>
        <article className="lesson card">
          <p className="lesson-intro">{day.lesson.intro}</p>
          {day.lesson.sections.map((sec) => (
            <div key={sec.heading} className="lesson-sec">
              <h3>{sec.heading}</h3>
              {sec.paragraphs?.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {sec.table && (
                <div className="table-wrap">
                  <table className="table">
                    <thead>
                      <tr>
                        {sec.table.head.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sec.table.rows.map((r) => (
                        <tr key={r[0]}>
                          {r.map((c, ci) => (
                            <td key={ci}>{c}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {sec.examples?.map((ex) => (
                <div key={ex.en} className="example">
                  <p className="example-en">{ex.en}</p>
                  <p className="muted">{ex.vi}</p>
                  <p className="secondary">{ex.note}</p>
                </div>
              ))}
              {sec.list && (
                <ol className="steps">
                  {sec.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ol>
              )}
              {sec.note && <p className="lesson-note">{sec.note}</p>}
            </div>
          ))}
        </article>
      </section>

      <section className="section" id="tu-vung">
        <div className="section-head">
          <div>
            <div className="eyebrow">Từ vựng · {day.vocab.length} từ</div>
            <h2 className="section-title">{day.vocabTitle ?? 'Từ vựng của ngày'}</h2>
          </div>
          <div className="btn-row">
            <Link to="/tu-vung" className="btn btn-sm">
              Ôn bằng flashcard
            </Link>
            <button
              className={`btn btn-sm ${done.vocab ? '' : 'btn-accent'}`}
              onClick={() => markStep(n, 'vocab', !done.vocab)}
            >
              {done.vocab && <Check size={14} strokeWidth={1.5} />}
              {done.vocab ? 'Đã học xong' : 'Đánh dấu đã học'}
            </button>
          </div>
        </div>
        <div className="card vocab-list">
          {day.vocab.map((v) => (
            <div key={v.word} className="vocab-row">
              <button
                className="btn btn-ghost btn-icon"
                onClick={() =>
                  speech.play(v.word, [
                    { s: 'N', a: 'us', t: v.word },
                    { s: 'N', a: 'us', t: v.example },
                  ])
                }
                aria-label={`Nghe ${v.word}`}
                disabled={!speech.supported}
              >
                <Volume2 size={16} strokeWidth={1.5} />
              </button>
              <div className="vocab-word">
                <b>{v.word}</b>
                <span className="code muted">{v.ipa}</span>
                <span className="muted">{v.pos}</span>
              </div>
              <div className="vocab-vi">{v.vi}</div>
              <div className="vocab-ex secondary">{v.example}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function SetCard({ setId, i }) {
  const { state } = useProgress();
  const set = getSet(setId);
  const attempts = state.attempts.filter((a) => a.setId === setId);
  const last = attempts[attempts.length - 1];
  const draft = state.drafts[setId];
  const drafted = draft ? Object.keys(draft.answers ?? {}).length : 0;
  const parts = [...new Set(set.flat.map((e) => e.group.part))];

  return (
    <div className="card set-card rise" style={{ '--i': i + 1 }}>
      <div className="set-top">
        <span className={`tag ${set.kind === 'diagnostic' || set.kind === 'mock' ? 'accent' : ''}`}>
          {KIND[set.kind]}
        </span>
        <span className="muted mono">
          {set.total} câu · {set.minutes}′
        </span>
      </div>
      <div className="card-title">{set.title}</div>
      <p className="muted set-parts">Part {parts.join(', ')}</p>
      {last && (
        <p className="set-last">
          Lần gần nhất <span className="mono">{formatDate(last.date)}</span>:{' '}
          <b className="mono">
            {last.correct}/{last.total}
          </b>
          {last.est?.total ? (
            <>
              {' '}
              · ước lượng <b className="mono">{last.est.total}</b>
            </>
          ) : null}
          {last.durationSec ? <span className="muted mono"> · {formatClock(last.durationSec)}</span> : null}
        </p>
      )}
      <div className="btn-row">
        <Link to={`/lam-bai/${setId}`} className={`btn ${last ? '' : 'btn-primary'}`}>
          {drafted ? `Làm tiếp (${drafted}/${set.total})` : last ? 'Làm lại' : 'Bắt đầu'}
        </Link>
        {last && (
          <Link to={`/lam-bai/${setId}?xem=${last.id}`} className="btn btn-ghost">
            Xem lại bài
          </Link>
        )}
      </div>
    </div>
  );
}
