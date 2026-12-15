import { Headphones, Square } from 'lucide-react';
import { hasClip } from '../lib/clip.js';

/*
  Nút nghe cho Part 1–4. Ở chế độ thi thật chỉ được nghe 1 lần cho tới khi nộp bài.
*/
export default function AudioPlayer({ id, lines, speech, plays = 0, onPlayed, strict, submitted }) {
  const playingThis = speech.speaking && speech.current === id;
  const locked = strict && !submitted && plays >= 1;

  if (!speech.supported && !hasClip(id)) {
    return (
      <p className="audio-note">Trình duyệt không hỗ trợ đọc tiếng Anh. Hãy dùng Chrome hoặc Edge trên máy tính.</p>
    );
  }

  const toggle = () => {
    if (playingThis) {
      speech.stop();
      return;
    }
    speech.play(id, lines, { group: id });
    onPlayed?.(id);
  };

  return (
    <div className="audio">
      <button
        type="button"
        className={`btn btn-sm ${playingThis ? '' : 'btn-primary'}`}
        onClick={toggle}
        disabled={locked && !playingThis}
      >
        {playingThis ? <Square size={14} strokeWidth={1.5} /> : <Headphones size={16} strokeWidth={1.5} />}
        {playingThis ? 'Dừng' : plays ? 'Nghe lại' : 'Nghe'}
      </button>
      {playingThis && (
        <span className="audio-wave" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      )}
      <span className="audio-count mono">
        {strict && !submitted ? `Đã nghe ${Math.min(plays, 1)}/1` : plays ? `Đã nghe ${plays} lần` : ''}
      </span>
    </div>
  );
}
