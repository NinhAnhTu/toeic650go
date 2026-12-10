import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Clock, Copy, NotebookPen, RotateCcw } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import QuestionGroup from '../components/QuestionGroup.jsx';
import AnswerSheet from '../components/AnswerSheet.jsx';
import RippleButton from '../components/RippleButton.jsx';
import Modal from '../components/Modal.jsx';
import { useNotify } from '../components/Toast.jsx';
import { getSet } from '../content/index.js';
import { PART_NAMES, tagName } from '../content/tags.js';
import { useProgress } from '../store/ProgressContext.jsx';
import useSpeech from '../hooks/useSpeech.js';
import useTimer from '../hooks/useTimer.js';
import { buildMistakeSet, gradeSet } from '../lib/grade.js';
import { formatClock } from '../lib/dates.js';
import { tutorReport } from '../lib/analytics.js';
import { targetsOf } from '../lib/scoring.js';

const KIND = { diagnostic: 'Test chẩn đoán', practice: 'Luyện tập', mock: 'Thi thử', review: 'Ôn câu sai' };

export default function Practice() {
  const { setId } = useParams();
  const { state } = useProgress();
  const [params] = useSearchParams();
  const reviewId = params.get('xem');

  // Bộ "Làm lại câu sai" được dựng một lần khi vào trang, để không đổi khi Sổ lỗi cập nhật
  const [mistakeSet] = useState(() => (setId === 'on-loi' ? buildMistakeSet(state.mistakes) : null));
  const set = setId === 'on-loi' ? mistakeSet : getSet(setId);
  const past = reviewId ? state.attempts.find((a) => a.id === reviewId) : null;

  if (!set) return <Navigate to="/" replace />;
  if (set.total === 0)
    return (
      <>
        <PageHeader
          back={{ to: '/so-loi', label: 'Sổ lỗi' }}
          title="Không còn câu sai"
          desc="Bạn đã thuộc hết các câu sai. Làm bài mới để có thêm dữ liệu."
        />
      </>
    );
  return <Runner key={`${setId}-${reviewId ?? 'new'}`} set={set} past={past} />;
}

function Runner({ set, past }) {
  const navigate = useNavigate();
  const notify = useNotify();
  const { state, saveDraft, clearDraft, addAttempt } = useProgress();
  const draft = past ? null : state.drafts[set.id];

  const [answers, setAnswers] = useState(past?.answers ?? draft?.answers ?? {});
  const [plays, setPlays] = useState(past?.plays ?? draft?.plays ?? {});
  const [startedAt, setStartedAt] = useState(draft?.startedAt ?? Date.now());
  const [result, setResult] = useState(past ?? null);
  const [confirm, setConfirm] = useState(false);
  const isTest = set.kind === 'diagnostic' || set.kind === 'mock';
  const [strict, setStrict] = useState(isTest && state.settings.strictListening);
  const submitted = Boolean(result);
  const elapsed = useTimer(startedAt, !submitted);
  const topRef = useRef(null);

  const speech = useSpeech(state.settings);
  const hasListening = set.flat.some((e) => e.group.part <= 4);

  // Lưu nháp để tải lại trang không mất bài
  useEffect(() => {
    if (submitted || past) return;
    if (Object.keys(answers).length || Object.keys(plays).length) saveDraft(set.id, { answers, plays, startedAt });
  }, [answers, plays, submitted, past, set.id, startedAt, saveDraft]);

  const answered = Object.keys(answers).filter((k) => set.flat.some((e) => e.q.id === k)).length;
  const rows = useMemo(
    () => set.flat.map((e) => ({ key: e.q.id, number: e.number, part: e.group.part, choices: e.q.options.length })),
    [set]
  );
  const keyMarks = useMemo(
    () => (submitted ? Object.fromEntries(set.flat.map((e) => [e.q.id, e.q.answer])) : null),
    [set, submitted]
  );

  const onAnswer = (qid, i) => setAnswers((a) => ({ ...a, [qid]: i }));
  const onPlayed = (gid) => setPlays((p) => ({ ...p, [gid]: (p[gid] ?? 0) + 1 }));

  const jump = (row) => {
    document.getElementById(`q-${row.number}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const submit = () => {
    speech.stop();
    const { attempt, results } = gradeSet(set, answers, { startedAt, plays });
    addAttempt(attempt, results);
    setResult(attempt);
    setConfirm(false);
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const restart = () => {
    clearDraft(set.id);
    navigate(`/lam-bai/${set.id}`, { replace: true });
    setAnswers({});
    setPlays({});
    setStartedAt(Date.now());
    setResult(null);
  };

  const copyReport = async () => {
    try {
      await navigator.clipboard.writeText(tutorReport(state));
      notify('Đã copy báo cáo. Dán vào chat với gia sư');
    } catch {
      notify('Trình duyệt chặn clipboard. Mở Sổ lỗi để copy thủ công', 'error');
    }
  };

  const backTo = set.day ? { to: `/ngay/${set.day}`, label: `Ngày ${set.day}` } : { to: '/so-loi', label: 'Sổ lỗi' };

  return (
    <div ref={topRef}>
      <PageHeader
        back={backTo}
        eyebrow={`${KIND[set.kind] ?? 'Bài tập'} · ${set.total} câu · gợi ý ${set.minutes} phút`}
        title={set.title}
        desc={submitted ? null : set.intro}
      />

      {submitted && <Summary attempt={result} set={set} onRestart={restart} onCopy={copyReport} />}

      <div className="runner">
        <div className="runner-main">
          {!submitted && hasListening && (
            <div className="runner-note card card-sm">
              <label className="check">
                <input type="checkbox" checked={strict} onChange={(e) => setStrict(e.target.checked)} />
                Chỉ nghe một lần như phòng thi
              </label>
              <span className="muted">Bấm Nghe ở từng nhóm câu. Part 1–2 chỉ hiện chữ cái, phải nghe đáp án.</span>
            </div>
          )}
          {set.groups.map((g) => (
            <QuestionGroup
              key={g.id}
              group={g}
              numbers={set.groupNumbers[g.id]}
              answers={answers}
              onAnswer={onAnswer}
              submitted={submitted}
              speech={speech}
              strict={strict}
              plays={plays[g.id] ?? 0}
              onPlayed={onPlayed}
              lookup={submitted || !['diagnostic', 'mock'].includes(set.kind)}
              day={set.day}
            />
          ))}
          {!submitted && (
            <div className="runner-end">
              <span className="muted">
                Đã tô <b className="mono">{answered}</b>/{set.total} câu
              </span>
              <RippleButton
                className="btn-primary btn-lg"
                onClick={() => (answered < set.total ? setConfirm(true) : submit())}
              >
                Nộp bài
              </RippleButton>
            </div>
          )}
        </div>

        <aside className="runner-side">
          <div className="sheet card">
            <div className="sheet-head">
              <div>
                <div className="card-title">Phiếu trả lời</div>
                <div className="muted sheet-sub">
                  {submitted ? (
                    <>
                      Đúng <b className="mono">{result.correct}</b>/{result.total}
                    </>
                  ) : (
                    <>
                      Đã tô <b className="mono">{answered}</b>/{set.total}
                    </>
                  )}
                </div>
              </div>
              <div className="sheet-clock code">
                <Clock size={14} strokeWidth={1.5} />
                {formatClock(submitted ? (result.durationSec ?? 0) : elapsed)}
              </div>
            </div>
            <AnswerSheet
              rows={rows}
              marks={answers}
              keyMarks={keyMarks}
              onMark={(r, i) => onAnswer(r.key, i)}
              onJump={jump}
              readOnly={submitted}
            />
            {!submitted && (
              <RippleButton
                className="btn-primary sheet-submit"
                onClick={() => (answered < set.total ? setConfirm(true) : submit())}
              >
                Nộp bài
              </RippleButton>
            )}
          </div>
        </aside>
      </div>

      {!submitted && (
        <div className="runner-bar">
          <span className="muted">
            <b className="mono">{answered}</b>/{set.total} · <span className="mono">{formatClock(elapsed)}</span>
          </span>
          <RippleButton
            className="btn-primary btn-sm"
            onClick={() => (answered < set.total ? setConfirm(true) : submit())}
          >
            Nộp bài
          </RippleButton>
        </div>
      )}

      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        title="Nộp bài khi còn câu bỏ trống?"
        actions={
          <>
            <button className="btn" onClick={() => setConfirm(false)}>
              Làm tiếp
            </button>
            <RippleButton className="btn-primary" onClick={submit}>
              Nộp bài
            </RippleButton>
          </>
        }
      >
        <p className="secondary">
          Còn {set.total - answered} câu chưa tô. Trong phòng thi không bị trừ điểm khi sai, nên đừng bỏ trống câu nào:
          đoán vẫn hơn.
        </p>
      </Modal>
    </div>
  );
}

function Summary({ attempt, set, onRestart, onCopy }) {
  const { state } = useProgress();
  const pct = Math.round((attempt.correct / attempt.total) * 100);
  const parts = Object.entries(attempt.byPart).sort(([a], [b]) => a - b);
  const weakest = Object.entries(attempt.byTag)
    .map(([tag, v]) => ({ tag, ...v, rate: v.correct / v.total }))
    .filter((t) => t.correct < t.total)
    .sort((a, b) => a.rate - b.rate || b.total - a.total)
    .slice(0, 5);
  const est = attempt.est;

  return (
    <section className="summary card rise">
      <div className="summary-score">
        {est?.total ? (
          <>
            <div className="eyebrow">Điểm ước lượng</div>
            <div className="summary-big mono">
              <span key={est.total} className="bump">
                {est.total}
              </span>
            </div>
            <div className="summary-lr">
              <span className="lr listen">
                Listening <b className="mono">{est.l}</b>
                <span className="muted"> / mục tiêu {targetsOf(state).l}</span>
              </span>
              <span className="lr read">
                Reading <b className="mono">{est.r}</b>
                <span className="muted"> / mục tiêu {targetsOf(state).r}</span>
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="eyebrow">Kết quả</div>
            <div className="summary-big mono">
              <span key={pct} className="bump">
                {pct}%
              </span>
            </div>
          </>
        )}
        <p className="muted summary-meta">
          Đúng <span className="mono">{attempt.correct}</span>/{attempt.total} câu
          {attempt.durationSec ? (
            <>
              {' '}
              · <span className="mono">{formatClock(attempt.durationSec)}</span>
            </>
          ) : null}
        </p>
        <div className="btn-row">
          <Link to="/so-loi" className="btn btn-primary">
            <NotebookPen size={16} strokeWidth={1.5} />
            Mở Sổ lỗi
          </Link>
          <button className="btn" onClick={onCopy}>
            <Copy size={16} strokeWidth={1.5} />
            Copy cho gia sư
          </button>
          <button className="btn btn-ghost" onClick={onRestart}>
            <RotateCcw size={16} strokeWidth={1.5} />
            Làm lại
          </button>
        </div>
      </div>

      <div className="summary-col">
        <div className="summary-label">Theo part</div>
        <ul className="rank">
          {parts.map(([p, v]) => (
            <li key={p}>
              <span>
                Part {p} <span className="muted">· {PART_NAMES[p]}</span>
              </span>
              <span className="mono">
                {v.correct}/{v.total}
              </span>
              <div className={`bar ${p <= 4 ? 'listen' : 'read'}`}>
                <span style={{ width: `${(v.correct / v.total) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="summary-col">
        <div className="summary-label">Cần ôn nhất</div>
        {weakest.length ? (
          <ul className="rank">
            {weakest.map((t, idx) => (
              <li key={t.tag}>
                <span>{tagName(t.tag)}</span>
                <span className="mono">
                  {t.correct}/{t.total}
                </span>
                <div className={`bar ${idx === 0 ? 'bad' : ''}`}>
                  <span style={{ width: `${(1 - t.rate) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">Không sai câu nào trong bộ này.</p>
        )}
        {set.kind === 'diagnostic' && (
          <p className="summary-tip secondary">
            Bấm Copy cho gia sư rồi dán vào chat. Mình sẽ dựa vào kết quả này để chỉnh bài từ Ngày 2.
          </p>
        )}
      </div>
    </section>
  );
}
