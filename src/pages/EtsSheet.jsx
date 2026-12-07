import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import AnswerSheet from '../components/AnswerSheet.jsx';
import Modal from '../components/Modal.jsx';
import RippleButton from '../components/RippleButton.jsx';
import { useNotify } from '../components/Toast.jsx';
import { useProgress } from '../store/ProgressContext.jsx';
import { TOEIC_PARTS, estimate, partOfNumber } from '../lib/scoring.js';
import { formatDate, toKey } from '../lib/dates.js';
import { PART_NAMES } from '../content/tags.js';

const SCOPES = {
  full: { label: 'Full 200 câu', from: 1, to: 200 },
  listening: { label: 'Chỉ Listening (1–100)', from: 1, to: 100 },
  reading: { label: 'Chỉ Reading (101–200)', from: 101, to: 200 },
};

const choicesOf = (n) => (partOfNumber(n) === 2 ? 3 : 4);

function rowsFor(scope) {
  const { from, to } = SCOPES[scope];
  return Array.from({ length: to - from + 1 }, (_, i) => {
    const n = from + i;
    return { key: n, number: n, part: partOfNumber(n), choices: choicesOf(n) };
  });
}

// Chấm phiếu: chỉ tính những câu đã có đáp án
export function gradeEts(entry) {
  const rows = rowsFor(entry.scope);
  let lc = 0;
  let lt = 0;
  let rc = 0;
  let rt = 0;
  const wrong = [];
  const byPart = {};
  for (const r of rows) {
    const k = entry.key[r.number];
    if (k == null) continue;
    const ok = entry.answers[r.number] === k;
    byPart[r.part] = byPart[r.part] ?? { correct: 0, total: 0 };
    byPart[r.part].total += 1;
    if (ok) byPart[r.part].correct += 1;
    else wrong.push(r.number);
    if (r.part <= 4) {
      lt += 1;
      if (ok) lc += 1;
    } else {
      rt += 1;
      if (ok) rc += 1;
    }
  }
  return { est: estimate({ lc, lt, rc, rt }), wrong, byPart, lc, lt, rc, rt };
}

export default function EtsSheet() {
  const { id } = useParams();
  return id ? <Editor id={id} /> : <SheetList />;
}

function SheetList() {
  const { state, saveEts, deleteEts } = useProgress();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [scope, setScope] = useState('full');
  const [toDelete, setToDelete] = useState(null);

  const create = () => {
    const entry = {
      id: `ets${Date.now().toString(36)}`,
      name: name.trim() || 'ETS · Test mới',
      scope,
      date: toKey(),
      createdAt: Date.now(),
      answers: {},
      key: {},
      gradedAt: null,
    };
    saveEts(entry);
    navigate(`/phieu-ets/${entry.id}`);
  };

  const sheets = [...state.ets].reverse();

  return (
    <>
      <PageHeader
        title="Phiếu ETS"
        desc="Làm đề trong sách ETS bản quyền, tô đáp án ở đây, rồi nhập đáp án đúng từ phần key của sách. Web chấm, quy đổi điểm và ghi số câu sai cho gia sư. Không có nội dung sách nào được lưu."
        actions={
          <RippleButton className="btn-primary" onClick={() => setOpen(true)}>
            <Plus size={16} strokeWidth={1.5} />
            Phiếu mới
          </RippleButton>
        }
      />

      {sheets.length === 0 ? (
        <div className="card">
          <EmptyState
            title="Chưa có phiếu nào"
            action={
              <button className="btn btn-primary" onClick={() => setOpen(true)}>
                Tạo phiếu đầu tiên
              </button>
            }
          >
            Mỗi phiếu ứng với một đề trong sách, ví dụ ETS 2024 · Test 1.
          </EmptyState>
        </div>
      ) : (
        <div className="ets-list">
          {sheets.map((e, i) => {
            const marked = Object.keys(e.answers).length;
            const keyed = Object.keys(e.key).length;
            const total = SCOPES[e.scope].to - SCOPES[e.scope].from + 1;
            return (
              <div key={e.id} className="card ets-item rise" style={{ '--i': i }}>
                <Link to={`/phieu-ets/${e.id}`} className="ets-link">
                  <div className="card-title">{e.name}</div>
                  <div className="muted">
                    {SCOPES[e.scope].label} · <span className="mono">{formatDate(e.date)}</span>
                  </div>
                </Link>
                <div className="ets-status">
                  {e.gradedAt && e.est ? (
                    <span className="ets-score mono">{e.est.total ?? e.est.l ?? e.est.r}</span>
                  ) : (
                    <span className="muted mono">
                      tô {marked}/{total} · key {keyed}/{total}
                    </span>
                  )}
                  <button
                    className="btn btn-ghost btn-icon"
                    onClick={() => setToDelete(e)}
                    aria-label={`Xóa ${e.name}`}
                  >
                    <Trash2 size={16} strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Phiếu mới"
        actions={
          <>
            <button className="btn" onClick={() => setOpen(false)}>
              Hủy
            </button>
            <RippleButton className="btn-primary" onClick={create}>
              Tạo phiếu
            </RippleButton>
          </>
        }
      >
        <div className="form">
          <label className="field">
            <span className="field-label">Tên đề</span>
            <input
              className="input"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="ETS 2024 · Test 1"
              onKeyDown={(e) => e.key === 'Enter' && create()}
            />
          </label>
          <div className="field">
            <span className="field-label">Phạm vi</span>
            <div className="segmented">
              {Object.keys(SCOPES).map((k) => (
                <button key={k} className={scope === k ? 'on' : ''} onClick={() => setScope(k)}>
                  {k === 'full' ? 'Full 200' : k === 'listening' ? 'Listening' : 'Reading'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        open={Boolean(toDelete)}
        onClose={() => setToDelete(null)}
        title={`Xóa phiếu “${toDelete?.name}”?`}
        actions={
          <>
            <button className="btn" onClick={() => setToDelete(null)}>
              Giữ lại
            </button>
            <button
              className="btn btn-danger"
              onClick={() => {
                deleteEts(toDelete.id);
                setToDelete(null);
              }}
            >
              Xóa phiếu
            </button>
          </>
        }
      >
        <p className="secondary">Bài làm và điểm của phiếu này sẽ mất, kể cả điểm trên biểu đồ.</p>
      </Modal>
    </>
  );
}

function Editor({ id }) {
  const { state, saveEts } = useProgress();
  const notify = useNotify();
  const entry = state.ets.find((e) => e.id === id);
  const [phase, setPhase] = useState(entry?.gradedAt ? 'result' : 'answers');
  const rows = useMemo(() => (entry ? rowsFor(entry.scope) : []), [entry]);
  const [active, setActive] = useState(rows[0]?.key ?? 1);
  const [paste, setPaste] = useState('');
  const [pasteFrom, setPasteFrom] = useState(rows[0]?.number ?? 1);

  const field = phase === 'key' ? 'key' : 'answers';
  const marks = entry?.[field] ?? {};

  const mark = (n, i) => {
    const next = { ...entry[field] };
    if (i == null) delete next[n];
    else next[n] = i;
    saveEts({ ...entry, [field]: next, gradedAt: null });
  };

  // Gõ A–D (hoặc 1–4) để tô ô đang chọn rồi nhảy câu tiếp theo
  useEffect(() => {
    if (!entry || phase === 'result') return undefined;
    const onKey = (e) => {
      if (e.target.closest('input, textarea, select') || e.ctrlKey || e.metaKey || e.altKey) return;
      const idx = rows.findIndex((r) => r.key === active);
      if (idx < 0) return;
      const row = rows[idx];
      const k = e.key.toLowerCase();
      const letter = 'abcd'.indexOf(k);
      const digit = '1234'.indexOf(k);
      const choice = letter >= 0 ? letter : digit;
      if (choice >= 0 && choice < row.choices) {
        e.preventDefault();
        mark(row.number, choice);
        if (idx < rows.length - 1) setActive(rows[idx + 1].key);
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        if (idx < rows.length - 1) setActive(rows[idx + 1].key);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        if (idx > 0) setActive(rows[idx - 1].key);
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault();
        mark(row.number, null);
        if (e.key === 'Backspace' && idx > 0) setActive(rows[idx - 1].key);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!entry) return <Navigate to="/phieu-ets" replace />;

  const total = rows.length;
  const marked = Object.keys(entry.answers).length;
  const keyed = Object.keys(entry.key).length;
  const graded = phase === 'result' ? gradeEts(entry) : null;

  const applyPaste = () => {
    const letters = paste.toUpperCase().replace(/[^ABCD]/g, '');
    if (!letters) return;
    const next = { ...entry.key };
    let n = Number(pasteFrom);
    for (const ch of letters) {
      if (n > rows[rows.length - 1].number) break;
      const i = 'ABCD'.indexOf(ch);
      if (i < choicesOf(n)) next[n] = i;
      n += 1;
    }
    saveEts({ ...entry, key: next, gradedAt: null });
    notify(`Đã nhập ${letters.length} đáp án từ câu ${pasteFrom}`);
    setPaste('');
    setPasteFrom(Math.min(n, rows[rows.length - 1].number));
  };

  const grade = () => {
    const g = gradeEts(entry);
    saveEts({ ...entry, gradedAt: Date.now(), est: g.est, wrong: g.wrong, byPart: g.byPart, date: toKey() });
    setPhase('result');
  };

  return (
    <>
      <PageHeader
        back={{ to: '/phieu-ets', label: 'Phiếu ETS' }}
        eyebrow={`${SCOPES[entry.scope].label} · ${formatDate(entry.date)}`}
        title={entry.name}
        actions={
          <div className="segmented">
            <button className={phase === 'answers' ? 'on' : ''} onClick={() => setPhase('answers')}>
              1. Bài làm <span className="mono muted">{marked}</span>
            </button>
            <button className={phase === 'key' ? 'on' : ''} onClick={() => setPhase('key')}>
              2. Đáp án <span className="mono muted">{keyed}</span>
            </button>
            <button className={phase === 'result' ? 'on' : ''} onClick={grade} disabled={!keyed}>
              3. Kết quả
            </button>
          </div>
        }
      />

      {phase !== 'result' ? (
        <div className="ets-editor">
          <div className="card ets-help">
            <p className="secondary">
              {phase === 'answers'
                ? 'Tô đáp án bạn đã chọn khi làm đề trên sách.'
                : 'Nhập đáp án đúng từ phần answer key ở cuối sách.'}{' '}
              Bấm số câu để chọn, rồi gõ <span className="kbd">A</span> <span className="kbd">B</span>{' '}
              <span className="kbd">C</span> <span className="kbd">D</span> để tô và tự sang câu kế.{' '}
              <span className="kbd">←</span>
              <span className="kbd">→</span> để di chuyển, <span className="kbd">⌫</span> để xóa.
            </p>
            {phase === 'key' && (
              <div className="paste">
                <label className="field">
                  <span className="field-label">Dán chuỗi đáp án</span>
                  <input
                    className="input mono"
                    value={paste}
                    onChange={(e) => setPaste(e.target.value)}
                    placeholder="ABDCA BCDAB …"
                  />
                </label>
                <label className="field paste-from">
                  <span className="field-label">Từ câu</span>
                  <input
                    className="input mono"
                    type="number"
                    min={rows[0].number}
                    max={rows[rows.length - 1].number}
                    value={pasteFrom}
                    onChange={(e) => setPasteFrom(e.target.value)}
                  />
                </label>
                <button className="btn" onClick={applyPaste} disabled={!paste.trim()}>
                  Điền
                </button>
              </div>
            )}
            <div className="ets-progress">
              <span className="muted">
                {phase === 'answers' ? 'Đã tô' : 'Đã nhập key'}{' '}
                <b className="mono">{phase === 'answers' ? marked : keyed}</b>/{total}
              </span>
              {phase === 'answers' ? (
                <button className="btn btn-sm" onClick={() => setPhase('key')}>
                  Sang nhập đáp án
                </button>
              ) : (
                <RippleButton className="btn-primary btn-sm" onClick={grade} disabled={!keyed}>
                  Chấm điểm
                </RippleButton>
              )}
            </div>
          </div>
          <div className="card ets-sheet">
            <AnswerSheet
              rows={rows}
              marks={marks}
              onMark={(r, i) => {
                setActive(r.key);
                mark(r.number, marks[r.number] === i ? null : i);
              }}
              onJump={(r) => setActive(r.key)}
              active={active}
            />
          </div>
        </div>
      ) : (
        <EtsResult entry={entry} graded={graded} rows={rows} />
      )}
    </>
  );
}

function EtsResult({ entry, graded, rows }) {
  const { est, wrong, byPart, lc, lt, rc, rt } = graded;
  return (
    <div className="ets-result">
      <section className="summary card rise">
        <div className="summary-score">
          <div className="eyebrow">Điểm ước lượng</div>
          <div className="summary-big mono">
            <span className="bump">{est.total ?? est.l ?? est.r ?? '–'}</span>
          </div>
          <div className="summary-lr">
            {est.l != null && (
              <span>
                Listening <b className="mono">{est.l}</b>{' '}
                <span className="muted mono">
                  ({lc}/{lt})
                </span>
              </span>
            )}
            {est.r != null && (
              <span>
                Reading <b className="mono">{est.r}</b>{' '}
                <span className="muted mono">
                  ({rc}/{rt})
                </span>
              </span>
            )}
          </div>
          <p className="muted summary-meta">
            Quy đổi theo bảng trung bình, đề thật có thể lệch khoảng ±25 điểm mỗi phần.
          </p>
        </div>
        <div className="summary-col">
          <div className="summary-label">Theo part</div>
          <ul className="rank">
            {TOEIC_PARTS.filter((p) => byPart[p.part]).map((p) => {
              const v = byPart[p.part];
              return (
                <li key={p.part}>
                  <span>
                    Part {p.part} <span className="muted">· {PART_NAMES[p.part]}</span>
                  </span>
                  <span className="mono">
                    {v.correct}/{v.total}
                  </span>
                  <div className="bar">
                    <span style={{ width: `${(v.correct / v.total) * 100}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="summary-col">
          <div className="summary-label">Câu sai</div>
          {TOEIC_PARTS.map((p) => {
            const list = wrong.filter((n) => n >= p.from && n <= p.to);
            return list.length ? (
              <p key={p.part} className="wrong-line">
                <span className="muted">Part {p.part}</span> <span className="mono">{list.join(', ')}</span>
              </p>
            ) : null;
          })}
          {!wrong.length && <p className="muted">Không sai câu nào.</p>}
          <p className="summary-tip secondary">
            Copy báo cáo ở Sổ lỗi để gửi gia sư, kèm câu hỏi trong sách nếu cần giảng chi tiết.
          </p>
        </div>
      </section>
      <div className="card ets-sheet">
        <AnswerSheet rows={rows} marks={entry.answers} keyMarks={entry.key} readOnly />
      </div>
    </div>
  );
}
