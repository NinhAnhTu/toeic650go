import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, RotateCcw, Undo2 } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Bubble from '../components/Bubble.jsx';
import Modal from '../components/Modal.jsx';
import Highlight from '../components/Highlight.jsx';
import { useNotify } from '../components/Toast.jsx';
import { QUESTIONS } from '../content/index.js';
import { LETTERS } from '../content/indexer.js';
import { PART_NAMES, tagName } from '../content/tags.js';
import { useProgress } from '../store/ProgressContext.jsx';
import { tutorReport, weakTags } from '../lib/analytics.js';

export default function Mistakes() {
  const { state, setMastered } = useProgress();
  const notify = useNotify();
  const [skill, setSkill] = useState('all');
  const [tag, setTag] = useState(null);
  const [showMastered, setShowMastered] = useState(false);
  const [report, setReport] = useState(null);

  const all = useMemo(
    () =>
      Object.values(state.mistakes)
        .filter((m) => QUESTIONS[m.qid])
        .sort((a, b) => b.count - a.count || b.lastAt - a.lastAt),
    [state.mistakes]
  );
  const open = all.filter((m) => !m.mastered);
  const mastered = all.filter((m) => m.mastered);
  const tags = weakTags(state);

  const filter = (list) =>
    list
      .filter((m) => (skill === 'all' ? true : skill === 'l' ? m.part <= 4 : m.part >= 5))
      .filter((m) => (tag ? m.tag === tag : true));

  const shown = filter(open);

  const copy = async () => {
    const text = tutorReport(state);
    try {
      await navigator.clipboard.writeText(text);
      notify('Đã copy báo cáo. Dán vào chat với gia sư');
    } catch {
      setReport(text);
    }
  };

  return (
    <>
      <PageHeader
        title="Sổ lỗi"
        desc="Mọi câu bạn làm sai được ghi ở đây. Làm đúng 2 lần liên tiếp thì câu đó chuyển sang Đã thuộc."
        actions={
          <>
            <button className="btn" onClick={copy}>
              <Copy size={16} strokeWidth={1.5} />
              Copy cho gia sư
            </button>
            {open.length > 0 && (
              <Link to="/lam-bai/on-loi" className="btn btn-primary">
                <RotateCcw size={16} strokeWidth={1.5} />
                Làm lại {open.length} câu sai
              </Link>
            )}
          </>
        }
      />

      {all.length === 0 ? (
        <div className="card">
          <EmptyState
            title="Sổ lỗi đang trống"
            action={
              <Link to="/lam-bai/d01-diagnostic" className="btn btn-primary">
                Làm test chẩn đoán
              </Link>
            }
          >
            Sau mỗi bài làm, các câu sai sẽ tự vào đây kèm giải thích tiếng Việt.
          </EmptyState>
        </div>
      ) : (
        <div className="mistakes">
          <aside className="mistakes-side">
            <div className="segmented" role="tablist">
              {[
                ['all', 'Tất cả'],
                ['l', 'Nghe'],
                ['r', 'Đọc'],
              ].map(([k, label]) => (
                <button key={k} className={skill === k ? 'on' : ''} onClick={() => setSkill(k)}>
                  {label}
                </button>
              ))}
            </div>
            <div className="filter-list">
              <button className={`filter ${tag === null ? 'on' : ''}`} onClick={() => setTag(null)}>
                <span>Mọi chủ điểm</span>
                <span className="mono muted">{open.length}</span>
              </button>
              {tags.map((t) => (
                <button key={t.tag} className={`filter ${tag === t.tag ? 'on' : ''}`} onClick={() => setTag(t.tag)}>
                  <span>{t.name}</span>
                  <span className="mono muted">{t.count}</span>
                </button>
              ))}
            </div>
          </aside>

          <div className="mistakes-main">
            {shown.length === 0 && <p className="muted">Không có câu sai nào khớp bộ lọc.</p>}
            {shown.map((m, i) => (
              <MistakeCard key={m.qid} m={m} i={i} onToggle={() => setMastered(m.qid, true)} />
            ))}

            {mastered.length > 0 && (
              <div className="mastered">
                <button className="btn btn-ghost btn-sm" onClick={() => setShowMastered((v) => !v)}>
                  {showMastered ? 'Ẩn' : 'Hiện'} {mastered.length} câu đã thuộc
                </button>
                {showMastered &&
                  filter(mastered).map((m, i) => (
                    <MistakeCard key={m.qid} m={m} i={i} mastered onToggle={() => setMastered(m.qid, false)} />
                  ))}
              </div>
            )}
          </div>
        </div>
      )}

      <Modal open={Boolean(report)} onClose={() => setReport(null)} size="lg" title="Báo cáo cho gia sư">
        <p className="secondary" style={{ marginBottom: 12 }}>
          Trình duyệt chặn copy tự động. Chọn hết đoạn dưới và copy thủ công.
        </p>
        <textarea
          className="input mono report"
          readOnly
          value={report ?? ''}
          rows={14}
          onFocus={(e) => e.target.select()}
        />
      </Modal>
    </>
  );
}

function MistakeCard({ m, i, mastered, onToggle }) {
  const { q, group, set, number } = QUESTIONS[m.qid];
  const prompt =
    q.stem ??
    (group.part === 2
      ? `“${group.audio[0].t}”`
      : group.part === 1
        ? 'Câu mô tả tranh'
        : group.part === 6
          ? `Chỗ trống ${number} trong đoạn văn`
          : '');

  return (
    <article className={`card mistake rise ${mastered ? 'is-mastered' : ''}`} style={{ '--i': i }}>
      <header className="mistake-head">
        <span className={`tag ${group.part <= 4 ? 'listen' : 'read'}`}>Part {group.part}</span>
        <span className="tag">{tagName(m.tag)}</span>
        <span className="muted mistake-src">
          {set.title} · câu {number}
          {m.count > 1 && <span className="mono"> · sai {m.count} lần</span>}
        </span>
      </header>
      <p className="mistake-prompt">
        {prompt
          .split('-------')
          .reduce(
            (acc, part, idx) => (idx === 0 ? [part] : [...acc, <span key={idx} className="stem-blank" />, part]),
            []
          )}
      </p>
      <div className="mistake-answers">
        {m.lastChoice != null && (
          <div className="mistake-ans">
            <Bubble index={m.lastChoice} state="wrong" size="sm" />
            <span className="secondary">{q.options[m.lastChoice]}</span>
          </div>
        )}
        <div className="mistake-ans">
          <Bubble index={q.answer} state="key" size="sm" />
          <span>{q.options[q.answer]}</span>
        </div>
      </div>
      <p className="mistake-explain">
        <Highlight text={q.explain} />
      </p>
      {q.vi && <p className="explain-vi">{q.vi}</p>}
      <footer className="mistake-foot">
        <span className="muted">
          {PART_NAMES[group.part]} · đáp án ({LETTERS[q.answer]})
        </span>
        <button className="btn btn-sm btn-ghost" onClick={onToggle}>
          {mastered ? <Undo2 size={14} strokeWidth={1.5} /> : <Check size={14} strokeWidth={1.5} />}
          {mastered ? 'Đưa lại vào Sổ lỗi' : 'Đã hiểu'}
        </button>
      </footer>
    </article>
  );
}
