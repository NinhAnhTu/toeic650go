import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { BookOpen, BookmarkPlus, Highlighter, Languages, StickyNote, Trash2, X } from 'lucide-react';
import { useProgress } from '../store/ProgressContext.jsx';
import { useNotify } from './Toast.jsx';

/*
  Bôi đen chữ trong đoạn văn hoặc transcript để:
  tô sáng, ghi chú, lưu vào thẻ từ của tôi, tra từ điển Cambridge Anh–Việt, mở Google Dịch.
  Phần tô sáng lưu theo nhóm câu (scope) và hiện lại mỗi lần mở bài.
*/
const NotesCtx = createContext(null);

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Chữ có tô sáng: tách đoạn text theo các cụm đã lưu
export function Marked({ text }) {
  const ctx = useContext(NotesCtx);
  const marks = ctx?.marks ?? [];
  if (!text || !marks.length) return text ?? null;
  const sorted = [...marks].sort((a, b) => b.text.length - a.text.length);
  const re = new RegExp(`(${sorted.map((m) => escapeRe(m.text)).join('|')})`, 'g');
  return text.split(re).map((part, i) => {
    const m = i % 2 === 1 ? sorted.find((x) => x.text === part) : null;
    return m ? (
      <mark key={i} className={`note-mark ${m.note ? 'has-note' : ''}`} data-note={m.id} title={m.note || undefined}>
        {part}
      </mark>
    ) : (
      part
    );
  });
}

// Câu chứa cụm được chọn, làm ví dụ cho thẻ từ
function sentenceOf(block, text) {
  const all = block?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const sentences = all.match(/[^.!?]+[.!?]*/g) ?? [all];
  return (sentences.find((s) => s.includes(text)) ?? text).trim();
}

const lookupUrl = (text) =>
  `https://dictionary.cambridge.org/dictionary/english-vietnamese/${encodeURIComponent(text.toLowerCase().trim().replace(/\s+/g, '-'))}`;
const translateUrl = (text) =>
  `https://translate.google.com/?sl=en&tl=vi&op=translate&text=${encodeURIComponent(text)}`;

export default function TextTools({ scope, lookup = true, day = null, children }) {
  const { state, addNote, removeNote, saveWord } = useProgress();
  const notify = useNotify();
  const ref = useRef(null);
  const [menu, setMenu] = useState(null);
  const marks = state.notes?.[scope] ?? [];

  const close = useCallback(() => setMenu(null), []);

  const openFromSelection = useCallback(() => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    const range = sel.getRangeAt(0);
    if (!ref.current?.contains(range.commonAncestorContainer)) return;
    const text = sel.toString().replace(/\s+/g, ' ').trim();
    if (!text || text.length > 160) return;
    const rect = range.getBoundingClientRect();
    const el =
      range.commonAncestorContainer.nodeType === 1
        ? range.commonAncestorContainer
        : range.commonAncestorContainer.parentElement;
    const block = el?.closest('p, li, .chat-text, .tline-en, .passage-heading');
    setMenu({ mode: 'menu', text, rect, sentence: sentenceOf(block, text) });
  }, []);

  // Điện thoại: chọn chữ bằng cách giữ và kéo hai đầu, nên chờ vùng chọn đứng yên rồi mới mở menu
  useEffect(() => {
    if (!window.matchMedia?.('(pointer: coarse)').matches) return undefined;
    let timer;
    const onChange = () => {
      clearTimeout(timer);
      timer = setTimeout(openFromSelection, 500);
    };
    document.addEventListener('selectionchange', onChange);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('selectionchange', onChange);
    };
  }, [openFromSelection]);

  const onPointerUp = (e) => {
    const markEl = e.target.closest?.('mark.note-mark');
    if (markEl && window.getSelection()?.isCollapsed) {
      const note = marks.find((m) => m.id === markEl.dataset.note);
      if (note) setMenu({ mode: 'mark', note, rect: markEl.getBoundingClientRect(), draft: note.note ?? '' });
      return;
    }
    // Chờ trình duyệt cập nhật vùng chọn (nhất là trên điện thoại)
    setTimeout(openFromSelection, 10);
  };

  const highlight = (note = '') => {
    const id = `n${Date.now().toString(36)}`;
    addNote(scope, { id, text: menu.text, note, at: Date.now() });
    window.getSelection()?.removeAllRanges();
    close();
  };

  const saveMine = (word, vi, note) => {
    const w = word.trim();
    if (!w) return;
    saveWord({
      key: `my:${w.toLowerCase()}`,
      word: w,
      vi: vi.trim(),
      note: note.trim(),
      example: menu.sentence,
      sourceDay: day,
      at: Date.now(),
    });
    addNote(scope, { id: `n${Date.now().toString(36)}`, text: menu.text, note: vi.trim(), at: Date.now() });
    window.getSelection()?.removeAllRanges();
    notify(`Đã lưu "${w}" vào Từ của tôi`);
    close();
  };

  return (
    <NotesCtx.Provider value={{ marks }}>
      <div ref={ref} className="text-tools" onMouseUp={onPointerUp} onTouchEnd={onPointerUp}>
        {children}
      </div>
      {menu && (
        <Popover rect={menu.rect} onClose={close} sticky={menu.mode !== 'menu'}>
          {menu.mode === 'menu' && (
            <div className="tt-actions">
              <button type="button" onClick={() => highlight()}>
                <Highlighter size={16} strokeWidth={1.5} />
                Tô sáng
              </button>
              <button type="button" onClick={() => setMenu({ ...menu, mode: 'note', draft: '' })}>
                <StickyNote size={16} strokeWidth={1.5} />
                Ghi chú
              </button>
              {lookup && (
                <>
                  <button type="button" onClick={() => setMenu({ ...menu, mode: 'word' })}>
                    <BookmarkPlus size={16} strokeWidth={1.5} />
                    Lưu từ
                  </button>
                  <a href={lookupUrl(menu.text)} target="_blank" rel="noreferrer" onClick={close}>
                    <BookOpen size={16} strokeWidth={1.5} />
                    Tra từ
                  </a>
                  <a href={translateUrl(menu.sentence)} target="_blank" rel="noreferrer" onClick={close}>
                    <Languages size={16} strokeWidth={1.5} />
                    Dịch câu
                  </a>
                </>
              )}
            </div>
          )}
          {menu.mode === 'note' && (
            <form
              className="tt-form"
              onSubmit={(e) => {
                e.preventDefault();
                highlight(menu.draft.trim());
              }}
            >
              <div className="tt-quote">{menu.text}</div>
              <textarea
                className="input"
                rows={3}
                autoFocus
                placeholder="Ghi chú của bạn, ví dụ: paraphrase của câu hỏi 49"
                value={menu.draft}
                onChange={(e) => setMenu({ ...menu, draft: e.target.value })}
              />
              <div className="btn-row">
                <button type="submit" className="btn btn-primary btn-sm">
                  Lưu ghi chú
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={close}>
                  Hủy
                </button>
              </div>
            </form>
          )}
          {menu.mode === 'word' && <WordForm menu={menu} onSave={saveMine} onCancel={close} />}
          {menu.mode === 'mark' && (
            <div className="tt-form">
              <div className="tt-quote">{menu.note.text}</div>
              <textarea
                className="input"
                rows={2}
                placeholder="Thêm ghi chú"
                value={menu.draft}
                onChange={(e) => setMenu({ ...menu, draft: e.target.value })}
              />
              <div className="btn-row">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    addNote(scope, { ...menu.note, note: menu.draft.trim() });
                    close();
                  }}
                >
                  Lưu
                </button>
                <a className="btn btn-sm" href={lookupUrl(menu.note.text)} target="_blank" rel="noreferrer">
                  <BookOpen size={14} strokeWidth={1.5} />
                  Tra từ
                </a>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    removeNote(scope, menu.note.id);
                    close();
                  }}
                >
                  <Trash2 size={14} strokeWidth={1.5} />
                  Bỏ tô
                </button>
              </div>
            </div>
          )}
        </Popover>
      )}
    </NotesCtx.Provider>
  );
}

function WordForm({ menu, onSave, onCancel }) {
  const single = !/\s/.test(menu.text);
  const [word, setWord] = useState(single ? menu.text.replace(/[^\p{L}'-]/gu, '').toLowerCase() : menu.text);
  const [vi, setVi] = useState('');
  const [note, setNote] = useState('');
  return (
    <form
      className="tt-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSave(word, vi, note);
      }}
    >
      <label className="field">
        <span className="field-label">Từ hoặc cụm từ</span>
        <input className="input" value={word} onChange={(e) => setWord(e.target.value)} />
      </label>
      <label className="field">
        <span className="field-label">Nghĩa tiếng Việt</span>
        <input
          className="input"
          autoFocus
          value={vi}
          placeholder="Bấm Tra từ nếu chưa biết nghĩa"
          onChange={(e) => setVi(e.target.value)}
        />
      </label>
      <label className="field">
        <span className="field-label">Ghi chú</span>
        <input
          className="input"
          value={note}
          placeholder="Từ loại, cách dùng, từ đồng nghĩa…"
          onChange={(e) => setNote(e.target.value)}
        />
      </label>
      <p className="muted tt-example">Ví dụ lấy từ bài: {menu.sentence}</p>
      <div className="btn-row">
        <button type="submit" className="btn btn-primary btn-sm" disabled={!word.trim()}>
          Lưu vào thẻ
        </button>
        <a className="btn btn-sm" href={lookupUrl(word || menu.text)} target="_blank" rel="noreferrer">
          <BookOpen size={14} strokeWidth={1.5} />
          Tra từ
        </a>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onCancel}>
          Hủy
        </button>
      </div>
    </form>
  );
}

// Bảng nổi cạnh vùng chọn, tự lật xuống dưới khi sát mép trên
function Popover({ rect, onClose, sticky, children }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ left: rect.left, top: rect.bottom + 8, ready: false });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const left = Math.min(window.innerWidth - w - 8, Math.max(8, rect.left + rect.width / 2 - w / 2));
    const above = rect.top - h - 8;
    const top = above > 8 ? above : Math.min(window.innerHeight - h - 8, rect.bottom + 8);
    setPos({ left, top, ready: true });
  }, [rect, children]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    const onDown = (e) => !ref.current?.contains(e.target) && onClose();
    // Đang gõ ghi chú thì không đóng khi trang cuộn (bàn phím điện thoại làm trang cuộn)
    const onScroll = () => !sticky && onClose();
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('touchstart', onDown);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('touchstart', onDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, [onClose, sticky]);

  return createPortal(
    <div
      ref={ref}
      className="tt-pop"
      role="dialog"
      style={{ left: pos.left, top: pos.top, visibility: pos.ready ? 'visible' : 'hidden' }}
    >
      <button type="button" className="tt-close" onClick={onClose} aria-label="Đóng">
        <X size={14} strokeWidth={1.5} />
      </button>
      {children}
    </div>,
    document.body
  );
}
