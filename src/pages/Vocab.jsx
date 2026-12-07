import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Volume2 } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import RippleButton from '../components/RippleButton.jsx';
import { useProgress } from '../store/ProgressContext.jsx';
import useSpeech from '../hooks/useSpeech.js';
import { allVocab } from '../lib/analytics.js';
import { isDue, INTERVALS } from '../lib/leitner.js';
import { formatDate, toKey } from '../lib/dates.js';

export default function Vocab() {
  const { state } = useProgress();
  const [tab, setTab] = useState('cards');
  const words = allVocab(state);

  return (
    <>
      <PageHeader
        title="Từ vựng"
        desc="Ôn theo hộp Leitner: nhớ thì thẻ lên hộp và lâu mới gặp lại, quên thì về hộp 1 và ôn lại ngay."
        actions={
          <div className="segmented">
            <button className={tab === 'cards' ? 'on' : ''} onClick={() => setTab('cards')}>
              Ôn thẻ
            </button>
            <button className={tab === 'list' ? 'on' : ''} onClick={() => setTab('list')}>
              Danh sách
            </button>
          </div>
        }
      />
      {words.length === 0 ? (
        <div className="card">
          <EmptyState
            title="Chưa có từ nào"
            action={
              <Link to="/ngay/1" className="btn btn-primary">
                Mở Ngày 1
              </Link>
            }
          >
            Từ vựng của một ngày được thêm vào đây khi bạn mở bài ngày đó.
          </EmptyState>
        </div>
      ) : tab === 'cards' ? (
        <Flashcards words={words} />
      ) : (
        <WordList words={words} />
      )}
    </>
  );
}

function Flashcards({ words }) {
  const { state, reviewWord } = useProgress();
  const speech = useSpeech({ rate: state.settings.rate, overrides: state.settings.voices });
  const today = toKey();
  // Hàng đợi cố định trong phiên ôn; thẻ quên được đẩy về cuối
  const [queue, setQueue] = useState(() => words.filter((w) => isDue(state.vocab[w.key], today)).map((w) => w.key));
  const [flipped, setFlipped] = useState(false);
  const [doneCount, setDoneCount] = useState(0);
  const byKey = useMemo(() => Object.fromEntries(words.map((w) => [w.key, w])), [words]);
  const card = byKey[queue[0]];
  const box = card ? (state.vocab[card.key]?.box ?? 0) : 0;

  const answer = (remembered) => {
    if (!card) return;
    reviewWord(card.key, remembered);
    setFlipped(false);
    setQueue((q) => (remembered ? q.slice(1) : [...q.slice(1), q[0]]));
    if (remembered) setDoneCount((n) => n + 1);
  };

  const say = (text) => speech.play(text, [{ s: 'N', a: 'us', t: text }]);

  useEffect(() => {
    const onKey = (e) => {
      if (!card || e.target.closest('input, textarea, select')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && e.key === '1') answer(false);
      else if (flipped && e.key === '2') answer(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (!card) {
    const next = words
      .map((w) => state.vocab[w.key]?.due)
      .filter(Boolean)
      .sort()[0];
    return (
      <div className="card">
        <EmptyState title="Đã ôn hết thẻ hôm nay">
          {doneCount ? `Bạn vừa ôn ${doneCount} thẻ. ` : ''}
          {next ? `Lượt ôn tiếp theo vào ${formatDate(next)}.` : ''}
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="flash-wrap">
      <div className="flash-meta">
        <span className="muted">
          Còn <b className="mono">{queue.length}</b> thẻ · đã nhớ <b className="mono">{doneCount}</b>
        </span>
        <span className="flash-box" aria-label={`Hộp ${box || 'mới'}`}>
          {[1, 2, 3, 4, 5].map((b) => (
            <span key={b} className={`box-dot ${b <= box ? 'on' : ''}`} />
          ))}
          <span className="muted mono">{box ? `hộp ${box}` : 'thẻ mới'}</span>
        </span>
      </div>

      <div key={card.key} className={`card flashcard rise ${flipped ? 'flipped' : ''}`}>
        <button className="flash-face" onClick={() => setFlipped((f) => !f)} aria-label="Lật thẻ">
          <span className="flash-word">{card.word}</span>
          <span className="flash-ipa">
            <span className="code">{card.ipa}</span> · {card.pos}
          </span>
          {flipped ? (
            <span className="flash-back">
              <span className="flash-vi">{card.vi}</span>
              <span className="secondary">{card.example}</span>
            </span>
          ) : (
            <span className="muted flash-hint">
              Bấm vào thẻ hoặc phím <span className="kbd">Space</span> để lật
            </span>
          )}
        </button>
        <button
          className="btn btn-ghost btn-icon flash-say"
          onClick={() => say(flipped ? card.example : card.word)}
          aria-label="Nghe"
          disabled={!speech.supported}
        >
          <Volume2 size={18} strokeWidth={1.5} />
        </button>
      </div>

      <div className="flash-actions">
        <RippleButton className="btn-lg" onClick={() => answer(false)} disabled={!flipped}>
          Chưa nhớ <span className="kbd">1</span>
        </RippleButton>
        <RippleButton className="btn-primary btn-lg" onClick={() => answer(true)} disabled={!flipped}>
          Nhớ rồi <span className="kbd">2</span>
        </RippleButton>
      </div>
      <p className="muted flash-note">
        Nhớ rồi: lên hộp {Math.min(5, box + 1)}, gặp lại sau {INTERVALS[Math.min(5, box + 1)]} ngày
      </p>
    </div>
  );
}

function WordList({ words }) {
  const { state } = useProgress();
  const speech = useSpeech({ rate: state.settings.rate, overrides: state.settings.voices });
  const days = [...new Set(words.map((w) => w.day))];
  return days.map((d) => (
    <section key={d} className="section first-tight">
      <h2 className="section-title">Ngày {d}</h2>
      <div className="card vocab-list">
        {words
          .filter((w) => w.day === d)
          .map((w) => {
            const box = state.vocab[w.key]?.box ?? 0;
            return (
              <div key={w.key} className="vocab-row">
                <button
                  className="btn btn-ghost btn-icon"
                  onClick={() => speech.play(w.key, [{ s: 'N', a: 'us', t: w.word }])}
                  aria-label={`Nghe ${w.word}`}
                  disabled={!speech.supported}
                >
                  <Volume2 size={16} strokeWidth={1.5} />
                </button>
                <div className="vocab-word">
                  <b>{w.word}</b>
                  <span className="code muted">{w.ipa}</span>
                  <span className="muted">{w.pos}</span>
                </div>
                <div className="vocab-vi">{w.vi}</div>
                <div className="flash-box" aria-label={`Hộp ${box}`}>
                  {[1, 2, 3, 4, 5].map((b) => (
                    <span key={b} className={`box-dot ${b <= box ? 'on' : ''}`} />
                  ))}
                </div>
              </div>
            );
          })}
      </div>
    </section>
  ));
}
