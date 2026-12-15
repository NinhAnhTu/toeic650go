"""Tạo file âm thanh cho mọi câu nghe Part 1-4 bằng Kokoro (nguồn mở, chạy trên máy, không gọi mạng).

Chuẩn bị một lần:
  pip install kokoro-onnx faster-whisper soundfile numpy
  Tải kokoro-v1.0.onnx và voices-v1.0.bin từ
  https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0

Chạy từ thư mục gốc của repo:
  python scripts/make-audio.py <thư mục chứa model> [--all]

Chỉ tạo lại nhóm câu có nội dung thay đổi. --all để tạo lại hết.

Mỗi câu được chỉnh về tốc độ gần với đề thi, rồi cho máy nhận dạng giọng nói nghe lại.
Nghe không ra đúng script thì đọc lại ở tốc độ khác và giữ bản tốt nhất.
"""
import difflib
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from audio_text import same, syllables, words
from faster_whisper import WhisperModel
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'audio'
MANIFEST = ROOT / 'src' / 'content' / 'audio.json'
SR = 24000

# Kokoro chỉ có giọng Mỹ và Anh. Người nói ghi là Úc được đọc bằng một giọng Anh khác.
VOICES = {
    'W-us': ('af_heart', 'en-us'), 'M-us': ('am_michael', 'en-us'), 'N-us': ('am_michael', 'en-us'),
    'W-gb': ('bf_emma', 'en-gb'), 'M-gb': ('bm_george', 'en-gb'), 'N-gb': ('bm_george', 'en-gb'),
    'W-au': ('bf_isabella', 'en-gb'), 'M-au': ('bm_fable', 'en-gb'), 'N-au': ('bf_isabella', 'en-gb'),
}
LETTERS = {'A': 'ˈeɪ.', 'B': 'bˈiː.', 'C': 'sˈiː.', 'D': 'dˈiː.'}
DIGITS = dict(zip('0123456789', 'oh one two three four five six seven eight nine'.split()))
# Âm tiết mỗi giây, không tính khoảng nghỉ. Khoảng 150-160 từ/phút như phần nghe TOEIC.
TARGET = 4.1
# Câu toàn từ ngắn (Do you have this in…) ít âm tiết mà vẫn nghe dồn, nên chặn thêm theo số từ mỗi giây
MAX_WORDS = 2.7
START_SPEED = 0.92


def spoken(text):
    """Số điện thoại đọc từng chữ số. Viết Ms. thành Miz để không bị đọc thành từng chữ cái."""
    text = text.replace('Ms. ', 'Miz ').replace('stockroom', 'stock room')
    return re.sub(r'\b(\d{3})-(\d{4})\b', lambda m: ', '.join(' '.join(DIGITS[d] for d in g) for g in m.groups()), text)


def trim(x):
    """Cắt lặng và tiếng nền hai đầu, làm nhỏ dần ở cuối để không có tiếng thừa."""
    n = int(0.01 * SR)
    peaks = np.array([np.abs(x[k:k + n]).max() for k in range(0, len(x) - n, n)])
    loud = np.flatnonzero(peaks > 0.03)
    if not len(loud):
        return x
    x = x[max(0, (loud[0] - 3) * n): (loud[-1] + 4) * n].copy()
    f = min(len(x), int(0.05 * SR))
    x[-f:] *= np.linspace(1, 0, f)
    return x


def level(x):
    """Mọi người nói to bằng nhau."""
    active = x[np.abs(x) > 0.01]
    rms = np.sqrt(np.mean(active ** 2)) if len(active) else 1
    x = x * (0.11 / rms)
    peak = np.max(np.abs(x))
    return x * (0.95 / peak) if peak > 0.95 else x


def pace(x, text):
    """Độ nhanh quy về âm tiết mỗi giây, bỏ các khoảng nghỉ dài hơn 0,15 giây."""
    n = int(0.01 * SR)
    quiet = [np.abs(x[k:k + n]).max() < 0.02 for k in range(0, len(x) - n, n)]
    active, run = 0, 0
    for q in quiet + [False]:
        if q:
            run += 1
        else:
            active += 1 + (run if run <= 15 else 0)
            run = 0
    sec = active * 0.01
    return max(syllables(text) / sec, len(text.split()) / sec * TARGET / MAX_WORDS)


class Reader:
    def __init__(self, models):
        self.tts = Kokoro(str(models / 'kokoro-v1.0.onnx'), str(models / 'voices-v1.0.bin'))
        self.asr = WhisperModel('small.en', device='cpu', compute_type='int8')

    def hear(self, x):
        y = np.interp(np.arange(0, len(x), SR / 16000), np.arange(len(x)), x).astype('float32')
        y = np.concatenate([np.zeros(8000, 'float32'), y, np.zeros(8000, 'float32')])
        return ' '.join(s.text for s in self.asr.transcribe(y, beam_size=5, language='en')[0]).strip()

    def say(self, text, voice, lang, speed, phonemes=False):
        return trim(level(self.tts.create(text, voice=voice, speed=speed, lang=lang, is_phonemes=phonemes)[0]))

    def line(self, text, voice, lang):
        said = spoken(text)
        speed = START_SPEED
        for _ in range(2):
            p = pace(self.say(said, voice, lang, speed), said)
            speed = float(np.clip(speed * TARGET / p, 0.66, 0.95))
        best = None
        # Câu ngắn đọc chậm đôi khi bị thêm một âm thừa: thử bỏ dấu chấm, đổi nhẹ tốc độ, rồi tốc độ thường
        bare = said.rstrip('.')
        tries = [(said, speed), (said, speed * 0.96), (bare, speed), (said, speed * 1.06), (bare, speed * 0.94)]
        for t, v in tries + [(said, 0.9), (said, 1.0)]:
            x = self.say(t, voice, lang, v)
            heard = self.hear(x)
            if same(text, heard):
                return x, pace(x, said), None
            score = difflib.SequenceMatcher(None, words(text), words(heard)).ratio()
            if best is None or score > best[0]:
                best = (score, x, heard)
        return best[1], pace(best[1], said), best[2]


def save(manifest):
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, separators=(',', ':')) + '\n', 'utf-8')


def silence(sec):
    return np.zeros(int(sec * SR), dtype=np.float32)


def main():
    models = Path(sys.argv[1])
    reader, paces, doubt = None, [], []
    raw = subprocess.run(['node', 'scripts/export-audio-lines.mjs'], cwd=ROOT, capture_output=True, check=True).stdout
    groups = json.loads(raw.decode('utf-8'))
    OUT.mkdir(parents=True, exist_ok=True)
    old = json.loads(MANIFEST.read_text('utf-8')) if MANIFEST.exists() and '--all' not in sys.argv else {}
    manifest = {}
    for g in groups:
        path = OUT / f"{g['id']}.mp3"
        if old.get(g['id'], {}).get('hash') == g['hash'] and path.exists():
            manifest[g['id']] = old[g['id']]
            continue
        reader = reader or Reader(models)
        parts, at, t = [silence(0.15)], [], 0.15
        for i, line in enumerate(g['lines']):
            key = f"{line['s']}-{line['a']}"
            voice, lang = VOICES[key]
            text = line['t']
            chunks = []
            if line.get('letter'):
                text = text[3:]
                chunks += [reader.say(LETTERS[line['letter']], voice, lang, START_SPEED, True), silence(0.3)]
            x, p, heard = reader.line(text, voice, lang)
            chunks.append(x)
            paces.append(p)
            if heard:
                doubt.append(f"{g['id']} {voice}: {text}  =>  {heard}")
            clip = np.concatenate(chunks).astype(np.float32)
            at.append([round(t, 2), round(t + len(clip) / SR, 2)])
            nxt = g['lines'][i + 1] if i + 1 < len(g['lines']) else None
            if nxt is None:
                gap = 0.2
            elif nxt.get('letter'):
                gap = 0.9
            elif (nxt['s'], nxt['a']) == (line['s'], line['a']):
                gap = 0.35
            else:
                gap = 0.55
            parts += [clip, silence(gap)]
            t += len(clip) / SR + gap
        sf.write(path, np.concatenate(parts), SR, format='MP3', subtype='MPEG_LAYER_III',
                 bitrate_mode='CONSTANT', compression_level=0.75)
        manifest[g['id']] = {'hash': g['hash'], 'at': at}
        save({**old, **manifest})  # bị ngắt giữa chừng thì lần sau chạy tiếp từ đây
        print(g['id'], f'{t:.1f}s', flush=True)
    keep = {f'{k}.mp3' for k in manifest}
    for f in OUT.glob('*.mp3'):
        if f.name not in keep:
            f.unlink()
    save(manifest)
    if paces:
        print(len(paces), 'câu, âm tiết/giây: trung bình', round(np.mean(paces), 2), 'nhanh nhất', round(max(paces), 2))
        print(len(paces) - len(doubt), 'câu máy nghe ra đúng script. Nên nghe lại các câu sau:')
        print('\n'.join(doubt))
    print(len(manifest), 'file,', round(sum(f.stat().st_size for f in OUT.glob('*.mp3')) / 1e6, 1), 'MB')


main()
