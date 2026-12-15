import { useCallback, useEffect, useRef, useState } from 'react';
import { hasClip, playClip, stopClip } from '../lib/clip.js';

/*
  Phần nghe Part 1–4 phát file thu sẵn (lib/clip.js). Từ vựng, và câu nghe khi không tải được file,
  thì đọc bằng Web Speech API với giọng có trên máy.
  TOEIC dùng giọng Mỹ, Anh, Úc, Canada. Ta chọn giọng theo accent và giới tính người nói.
  Line: { s: 'M' | 'W' | 'N', a: 'us' | 'gb' | 'au', t: 'text' }
*/
const LANG = { us: 'en-US', gb: 'en-GB', au: 'en-AU', ca: 'en-CA' };

const FEMALE =
  /(zira|aria|jenny|michelle|ana\b|emma|ava|hazel|susan|libby|sonia|maisie|natasha|catherine|clara|samantha|karen|moira|tessa|serena|fiona|victoria|allison|female|woman|elsa|linda|heather|amber|ashley|cora|elizabeth|jane|nancy|sara|kate|olivia|isla|freya)/i;
const MALE =
  /(david|mark|guy|george|ryan|william|daniel|alex|fred|christopher|eric|brian|andrew|thomas|liam|james|richard|male|man\b|roger|steffan|tony|jason|davis|noah|oliver|elliot|ethan|duncan|ken|connor|alfie)/i;

// Giọng hiệu ứng và giọng robot đời cũ của iPhone, Mac: đọc gấp, khựng, không dùng để luyện nghe
const NOVELTY =
  /^(albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;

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

// Ưu tiên: giọng người dùng chọn > đúng accent + giới tính > đúng accent > en-US > bất kỳ giọng tiếng Anh.
// preferLocal: chọn giọng cài sẵn trên máy trước giọng online. Giọng online tự nhiên hơn nhưng
// tải qua mạng nên đôi khi bị giật khi mạng chập chờn.
export function pickVoice(all, accent = 'us', speaker = 'N', overrides = {}, preferLocal = false) {
  if (!all.length) return null;
  const chosen = overrides[accent] && all.find((v) => v.voiceURI === overrides[accent]);
  if (chosen) return chosen;
  const clean = all.filter((v) => !NOVELTY.test(v.name));
  const voices = clean.length ? clean : all;
  const lang = (LANG[accent] ?? 'en-US').toLowerCase();
  const byLang = voices.filter((v) => v.lang.toLowerCase().replace('_', '-') === lang);
  const score = (v) => (preferLocal ? (v.localService ? 2 : 0) : /natural|online/i.test(v.name) ? 2 : 0);
  const natural = (list) => [...list].sort((a, b) => score(b) - score(a));
  const want = speaker === 'N' ? null : speaker;
  const pool = byLang.length ? byLang : voices.filter((v) => v.lang.toLowerCase().startsWith('en-us'));
  const gendered = want ? pool.filter((v) => genderOf(v) === want) : pool;
  return natural(gendered)[0] ?? natural(pool)[0] ?? voices[0];
}

// Chrome tự dừng khi một lần đọc quá dài (khoảng 15 giây), nên chỉ tách câu với đoạn dài.
// Câu ngắn như "A. She's typing on a keyboard." đọc liền một lần, không bị ngắt giữa chữ cái và câu.
const MAX_CHUNK = 220;

export function splitSentences(text) {
  if (text.length <= MAX_CHUNK) return [text];
  const pieces = text.match(/[^.!?]+[.!?]+["']?|[^.!?]+$/g)?.map((s) => s.trim()) ?? [text];
  const chunks = [];
  for (const p of pieces) {
    const lastChunk = chunks[chunks.length - 1];
    if (lastChunk && lastChunk.length + p.length + 1 <= MAX_CHUNK) chunks[chunks.length - 1] = `${lastChunk} ${p}`;
    else chunks.push(p);
  }
  return chunks.filter(Boolean);
}

export default function useSpeech({ rate = 0.95, voices: overrides = {}, localVoices = false } = {}) {
  const voices = useVoices();
  const [speaking, setSpeaking] = useState(false);
  const [current, setCurrent] = useState(null);
  const runId = useRef(0);
  // Giữ tham chiếu tới utterance đang đọc: Chrome có lỗi dọn rác mất utterance làm onend không chạy
  const alive = useRef(null);

  const stop = useCallback(() => {
    runId.current += 1;
    stopClip();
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
        const voice = pickVoice(voices, line.a, line.s, overrides, localVoices);
        const pitch =
          line.s === 'W' && genderOf(voice ?? {}) !== 'W'
            ? 1.15
            : line.s === 'M' && genderOf(voice ?? {}) === 'W'
              ? 0.85
              : 1;
        for (const sentence of splitSentences(line.t)) queue.push({ text: sentence, voice, pitch, pause: false });
        // Cùng một người nói tiếp thì nghỉ ngắn như ngắt câu, đổi người thì nghỉ dài hơn
        const nextLine = lines[lines.indexOf(line) + 1];
        const same = nextLine && nextLine.s === line.s && nextLine.a === line.a;
        queue.push({ pause: true, ms: same ? 180 : 450 });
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
          setTimeout(next, item.ms ?? 450);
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
        alive.current = u;
        window.speechSynthesis.speak(u);
      };
      // Đọc ngay sau cancel() hay làm Chrome nuốt mất câu đầu, nên chờ một nhịp
      setTimeout(next, 120);
    },
    [voices, rate, overrides, localVoices, stop]
  );

  // Phát một đoạn có id, để giao diện biết đoạn nào đang đọc.
  // clip: { group, line } để phát file thu sẵn của nhóm câu, hoặc riêng một câu trong đó
  const play = useCallback(
    (id, lines, clip) => {
      setCurrent(id);
      if (!clip || !hasClip(clip.group)) {
        speak(lines);
        return;
      }
      stop();
      const run = runId.current;
      setSpeaking(true);
      playClip(clip.group, {
        line: clip.line ?? null,
        rate,
        onEnd: () => runId.current === run && setSpeaking(false),
        onError: () => {
          if (runId.current !== run) return;
          setSpeaking(false);
          speak(lines);
        },
      });
    },
    [speak, stop, rate]
  );

  useEffect(() => stop, [stop]);

  return { speak, play, stop, speaking, current, voices, supported: speechSupported };
}
