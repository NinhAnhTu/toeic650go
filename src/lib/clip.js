import AUDIO from '../content/audio.json';

/*
  Phát file âm thanh thu sẵn trong public/audio (tạo bằng scripts/make-audio.py).
  Mỗi nhóm câu một file; AUDIO[id].at là mốc bắt đầu và kết thúc của từng câu trong file.
*/
// Tốc độ 0,95 trong Cài đặt là tốc độ gốc của file, các mức khác tính theo đó
const BASE_RATE = 0.95;
let el = null;
let cancel = null;

export const hasClip = (groupId) => Boolean(AUDIO[groupId]);

export function stopClip() {
  cancel?.();
  cancel = null;
  el?.pause();
}

// line: chỉ phát một câu. Phải gọi ngay trong lúc bấm nút, iPhone chặn phát tự động.
export function playClip(groupId, { line = null, rate = BASE_RATE, onEnd, onError }) {
  stopClip();
  const { hash, at } = AUDIO[groupId];
  const [start, end] = line === null ? [0, Infinity] : [Math.max(0, at[line][0] - 0.05), at[line][1] + 0.1];
  el ??= new Audio();
  const audio = el;
  const src = `${import.meta.env.BASE_URL}audio/${groupId}.mp3?v=${hash}`;
  const fresh = audio.dataset.src !== src;
  if (fresh) {
    audio.src = src;
    audio.dataset.src = src;
  }
  audio.preservesPitch = true;
  audio.defaultPlaybackRate = rate / BASE_RATE;
  audio.playbackRate = rate / BASE_RATE;

  let timer = null;
  let done = false;
  const seek = () => {
    if (audio.currentTime !== start) audio.currentTime = start;
  };
  const clean = () => {
    done = true;
    clearInterval(timer);
    audio.removeEventListener('loadedmetadata', seek);
    audio.removeEventListener('ended', finish);
    audio.removeEventListener('error', fail);
  };
  function finish() {
    if (done) return;
    clean();
    audio.pause();
    onEnd?.();
  }
  function fail() {
    if (done) return;
    clean();
    delete audio.dataset.src;
    onError?.();
  }
  cancel = clean;
  audio.addEventListener('ended', finish);
  audio.addEventListener('error', fail);
  if (!fresh && audio.readyState >= 1) seek();
  else audio.addEventListener('loadedmetadata', seek, { once: true });
  if (end !== Infinity)
    timer = setInterval(() => {
      if (!audio.seeking && audio.currentTime >= end) finish();
    }, 30);
  audio.play().catch((e) => {
    if (e.name !== 'AbortError') fail();
  });
}
