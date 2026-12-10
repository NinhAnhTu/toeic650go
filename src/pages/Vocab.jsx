import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shuffle, Trash2, Volume2 } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import RippleButton from '../components/RippleButton.jsx';
import { useProgress } from '../store/ProgressContext.jsx';
import useSpeech from '../hooks/useSpeech.js';
import { allVocab } from '../lib/analytics.js';
import { isDue, INTERVALS } from '../lib/leitner.js';
import { formatDate, toKey } from '../lib/dates.js';

const dayLabel = (d) => (d === 'mine' ? 'Từ của tôi' : `Ngày ${d}`);

function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Vocab() {
  const { state } = useProgress();
  const [tab, setTab] = useState('cards');
  const words = allVocab(state);

  return (
    <>
      <PageHeader
        title="Từ vựng"
        desc="Ôn theo hộp Leitner: nhớ thì thẻ lên hộp và lâu mới gặp lại, quên thì về hộp 1. Ôn tự do để xem lại thẻ bất cứ lúc nào."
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
        <Review words={words} />
      ) : (
        <WordList words={words} />
      )}
    </>
  );
}

// Chọn chế độ ôn: đến hạn theo Leitner, hoặc ôn tự do theo bộ thẻ
function Review({ words }) {
  const { state } = useProgress();
  const today = toKey();
  const due = words.filter((w) => isDue(state.vocab[w.key], today));
  const [mode, setMode] = useState(due.length ? 'due' : 'free');
  const [deck, setDeck] = useState('all');
  const [reverse, setReverse] = useState(false);
  const [round, setRound] = useState(0);

  const decks = [
    ['all', 'Tất cả'],
    ['hard', 'Từ khó'],
    ...[...new Set(words.map((w) => w.day))].map((d) => [String(d), dayLabel(d)]),
  ];
  const deckWords =
    deck === 'all'
      ? words
      : deck === 'hard'
        ? words.filter((w) => (state.vocab[w.key]?.box ?? 0) <= 1 && state.vocab[w.key]?.seen)
        : words.filter((w) => String(w.day) === deck);

  return (
    <div className="flash-wrap">
      <div className="review-bar">
        <div className="segmented">
          <button className={mode === 'due' ? 'on' : ''} onClick={() => setMode('due')}>
            Đến hạn <span className="mono">{due.length}</span>
          </button>
          <button className={mode === 'free' ? 'on' : ''} onClick={() => setMode('free')}>
            Ôn tự do
          </button>
        </div>
        <div className="segmented">
          <button className={!reverse ? 'on' : ''} onClick={() => setReverse(false)}>
            Anh → Việt
          </button>
          <button className={reverse ? 'on' : ''} onClick={() => setReverse(true)}>
            Việt → Anh
          </button>
        </div>
      </div>

      {mode === 'free' && (
        <div className="deck-bar">
          {decks.map(([k, label]) => (
            <button
              key={k}
              type="button"
              className={`filter-chip ${deck === k ? 'on' : ''}`}
              onClick={() => setDeck(k)}
            >
              {label}
            </button>
          ))}
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRound((r) => r + 1)}>
            <Shuffle size={14} strokeWidth={1.5} />
            Trộn lại
          </button>
        </div>
      )}

      {mode === 'due' ? (
        <Flashcards key={`due-${reverse}`} words={due} schedule reverse={reverse} onEmpty={() => setMode('free')} />
      ) : deckWords.length ? (
        <Flashcards key={`free-${deck}-${reverse}-${round}`} words={shuffled(deckWords)} reverse={reverse} />
      ) : (
        <div className="card">
          <EmptyState title="Chưa có thẻ trong bộ này">
            Từ khó là thẻ bạn đã ôn nhưng bấm Chưa nhớ. Thử bộ khác hoặc ôn Tất cả.
          </EmptyState>
        </div>
      )}
    </div>
  );
}

function Flashcards({ words, schedule = false, reverse = false, onEmpty }) {
  const { state, reviewWord } = useProgress();
  const speech = useSpeech(state.settings);
  // Hàng đợi cố định trong phiên ôn; thẻ quên được đẩy về cuối
  const [queue, setQueue] = useState(() => words.map((w) => w.key));
  const [flipped, setFlipped] = useState(false);
  const [doneCount, setDoneCount] = useState(0);
  const byKey = useMemo(() => Object.fromEntries(words.map((w) => [w.key, w])), [words]);
  const card = byKey[queue[0]];
  const box = card ? (state.vocab[card.key]?.box ?? 0) : 0;

  const answer = (remembered) => {
    if (!card) return;
    if (schedule) reviewWord(card.key, remembered);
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
    const next = Object.values(state.vocab)
      .map((v) => v.due)
      .filter((d) => d && d > toKey())
      .sort()[0];
    return (
      <div className="card">
        <EmptyState
          title={schedule ? 'Đã ôn hết thẻ đến hạn hôm nay' : 'Xong một vòng'}
          action={
            schedule && onEmpty ? (
              <button className="btn btn-primary" onClick={onEmpty}>
                Ôn tự do
              </button>
            ) : null
          }
        >
          {doneCount ? `Bạn vừa nhớ ${doneCount} thẻ. ` : ''}
          {schedule && next ? `Lượt đến hạn tiếp theo vào ${formatDate(next)}. ` : ''}
          {schedule ? 'Vẫn muốn ôn thêm thì chọn Ôn tự do, không ảnh hưởng lịch ôn.' : 'Bấm Trộn lại để ôn vòng mới.'}
        </EmptyState>
      </div>
    );
  }

  const front = reverse ? card.vi : card.word;

  return (
    <>
      <div className="flash-meta">
        <span className="muted">
          Còn <b className="mono">{queue.length}</b> thẻ · đã nhớ <b className="mono">{doneCount}</b>
          {!schedule && ' · ôn tự do, không đổi lịch ôn'}
        </span>
        <span className="flash-box" aria-label={`Hộp ${box || 'mới'}`}>
          {[1, 2, 3, 4, 5].map((b) => (
            <span key={b} className={`box-dot ${b <= box ? 'on' : ''}`} />
          ))}
          <span className="muted mono">{box ? `hộp ${box}` : 'thẻ mới'}</span>
        </span>
      </div>

      <div key={card.key} className={`card flashcard rise ${flipped ? 'flipped' : ''}`}>
        <span className="flash-deck muted">{dayLabel(card.day)}</span>
        <button className="flash-face" onClick={() => setFlipped((f) => !f)} aria-label="Lật thẻ">
          <span className={`flash-word ${reverse ? 'is-vi' : ''}`}>{front}</span>
          {!reverse && (card.ipa || card.pos) && (
            <span className="flash-ipa">
              {card.ipa && <span className="code">{card.ipa}</span>}
              {card.ipa && card.pos && ' · '}
              {card.pos}
            </span>
          )}
          {flipped ? (
            <span className="flash-back">
              {reverse ? (
                <span className="flash-vi">
                  {card.word}
                  {card.ipa && <span className="code flash-ipa-inline"> {card.ipa}</span>}
                </span>
              ) : (
                <span className="flash-vi">{card.vi || 'Chưa ghi nghĩa'}</span>
              )}
              {card.example && <span className="secondary">{card.example}</span>}
              {card.note && <span className="muted flash-note-text">{card.note}</span>}
            </span>
          ) : (
            <span className="muted flash-hint">
              Bấm vào thẻ hoặc phím <span className="kbd">Space</span> để lật
            </span>
          )}
        </button>
        <button
          className="btn btn-ghost btn-icon flash-say"
          onClick={() => say(flipped && card.example ? card.example : card.word)}
          aria-label="Nghe"
          disabled={!speech.supported || (reverse && !flipped)}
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
        {schedule
          ? `Nhớ rồi: lên hộp ${Math.min(5, box + 1)}, gặp lại sau ${INTERVALS[Math.min(5, box + 1)]} ngày`
          : 'Chưa nhớ: thẻ quay lại cuối hàng trong vòng này'}
      </p>
    </>
  );
}

function WordList({ words }) {
  const { state, removeWord } = useProgress();
  const speech = useSpeech(state.settings);
  const days = [...new Set(words.map((w) => w.day))];
  return days.map((d) => (
    <section key={d} className="section first-tight">
      <h2 className="section-title">{dayLabel(d)}</h2>
      {d === 'mine' && <p className="muted section-note">Từ bạn bôi đen và lưu khi đọc bài hoặc transcript.</p>}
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
                  {w.ipa && <span className="code muted">{w.ipa}</span>}
                  {w.pos && <span className="muted">{w.pos}</span>}
                </div>
                <div className="vocab-vi">
                  {w.vi || <span className="muted">Chưa ghi nghĩa</span>}
                  {w.note && <span className="muted vocab-note"> · {w.note}</span>}
                </div>
                <div className="vocab-end">
                  <div className="flash-box" aria-label={`Hộp ${box}`}>
                    {[1, 2, 3, 4, 5].map((b) => (
                      <span key={b} className={`box-dot ${b <= box ? 'on' : ''}`} />
                    ))}
                  </div>
                  {w.mine && (
                    <button
                      className="btn btn-ghost btn-icon btn-sm"
                      onClick={() => removeWord(w.key)}
                      aria-label={`Xóa ${w.word}`}
                    >
                      <Trash2 size={14} strokeWidth={1.5} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
      </div>
    </section>
  ));
}
