import { useCallback, useEffect, useRef, useState } from 'react';

/*
  Đọc script nghe bằng Web Speech API.
  TOEIC dùng giọng Mỹ, Anh, Úc, Canada. Ta chọn giọng theo accent và giới tính người nói.
  Line: { s: 'M' | 'W' | 'N', a: 'us' | 'gb' | 'au', t: 'text' }
*/
const LANG = { us: 'en-US', gb: 'en-GB', au: 'en-AU', ca: 'en-CA' };

const FEMALE =
  /(zira|aria|jenny|michelle|ana\b|emma|ava|hazel|susan|libby|sonia|maisie|natasha|catherine|clara|samantha|karen|moira|tessa|serena|fiona|victoria|allison|female|woman|elsa|linda|heather|amber|ashley|cora|elizabeth|jane|nancy|sara|kate|olivia|isla|freya)/i;
const MALE =
  /(david|mark|guy|george|ryan|william|daniel|alex|fred|christopher|eric|brian|andrew|thomas|liam|james|richard|male|man\b|roger|steffan|tony|jason|davis|noah|oliver|elliot|ethan|duncan|ken|connor|alfie)/i;

export const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

export function useVoices() {
  const [voices, setVoices] = useState(() => (speechSupported ? window.speechSynthesis.getVoices() : []));
  useEffect(() => {
    if (!speechSupported) return undefined;
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load);
  }, []);
  return voices.filter((v) => v.lang?.toLowerCase().startsWith('en'));
}

function genderOf(voice) {
  if (FEMALE.test(voice.name)) return 'W';
  if (MALE.test(voice.name)) return 'M';
  return null;
}

// Ưu tiên: giọng người dùng chọn > đúng accent + giới tính > đúng accent > en-US > bất kỳ giọng tiếng Anh
export function pickVoice(voices, accent = 'us', speaker = 'N', overrides = {}) {
  if (!voices.length) return null;
  const chosen = overrides[accent] && voices.find((v) => v.voiceURI === overrides[accent]);
  if (chosen) return chosen;
  const lang = (LANG[accent] ?? 'en-US').toLowerCase();
  const byLang = voices.filter((v) => v.lang.toLowerCase().replace('_', '-') === lang);
  const natural = (list) => [...list].sort((a, b) => /natural|online/i.test(b.name) - /natural|online/i.test(a.name));
  const want = speaker === 'N' ? null : speaker;
  const pool = byLang.length ? byLang : voices.filter((v) => v.lang.toLowerCase().startsWith('en-us'));
  const gendered = want ? pool.filter((v) => genderOf(v) === want) : pool;
  return natural(gendered)[0] ?? natural(pool)[0] ?? voices[0];
}

// Tách câu dài để tránh lỗi Chrome tự dừng khi một utterance quá dài
function splitSentences(text) {
  return (
    text
      .match(/[^.!?]+[.!?]+["']?|[^.!?]+$/g)
      ?.map((s) => s.trim())
      .filter(Boolean) ?? [text]
  );
}

export default function useSpeech({ rate = 0.95, overrides = {} } = {}) {
  const voices = useVoices();
  const [speaking, setSpeaking] = useState(false);
  const [current, setCurrent] = useState(null);
  const runId = useRef(0);

  const stop = useCallback(() => {
    runId.current += 1;
    if (speechSupported) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, []);

  const speak = useCallback(
    (lines) => {
      if (!speechSupported) return;
      stop();
      const id = runId.current;
      const queue = [];
      for (const line of lines) {
        const voice = pickVoice(voices, line.a, line.s, overrides);
        const pitch =
          line.s === 'W' && genderOf(voice ?? {}) !== 'W'
            ? 1.15
            : line.s === 'M' && genderOf(voice ?? {}) === 'W'
              ? 0.85
              : 1;
        for (const sentence of splitSentences(line.t)) queue.push({ text: sentence, voice, pitch, pause: false });
        queue.push({ pause: true });
      }
      setSpeaking(true);
      let i = 0;
      const next = () => {
        if (runId.current !== id) return;
        if (i >= queue.length) {
          setSpeaking(false);
          return;
        }
        const item = queue[i];
        i += 1;
        if (item.pause) {
          setTimeout(next, 450);
          return;
        }
        const u = new SpeechSynthesisUtterance(item.text);
        if (item.voice) {
          u.voice = item.voice;
          u.lang = item.voice.lang;
        }
        u.rate = rate;
        u.pitch = item.pitch;
        u.onend = next;
        u.onerror = next;
        window.speechSynthesis.speak(u);
      };
      next();
    },
    [voices, rate, overrides, stop]
  );

  // Phát một đoạn có id, để giao diện biết đoạn nào đang đọc
  const play = useCallback(
    (id, lines) => {
      speak(lines);
      setCurrent(id);
    },
    [speak]
  );

  useEffect(() => stop, [stop]);

  return { speak, play, stop, speaking, current, voices, supported: speechSupported };
}
