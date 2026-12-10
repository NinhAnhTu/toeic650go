import { useRef, useState } from 'react';
import { Download, Upload, Volume2 } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import Modal from '../components/Modal.jsx';
import { useNotify } from '../components/Toast.jsx';
import { useProgress } from '../store/ProgressContext.jsx';
import useSpeech, { pickVoice } from '../hooks/useSpeech.js';
import { formatDate, toKey } from '../lib/dates.js';
import { currentDay, extendedExamDate, restartAt, totalDays } from '../lib/plan.js';
import { TARGET_OPTIONS, targetsOf } from '../lib/scoring.js';

const ACCENTS = [
  {
    key: 'us',
    label: 'Giọng Mỹ',
    lang: 'en-us',
    sample: 'Where should I put these boxes? In the storage room, please.',
  },
  { key: 'gb', label: 'Giọng Anh', lang: 'en-gb', sample: 'The meeting has been moved to Thursday afternoon.' },
  {
    key: 'au',
    label: 'Giọng Úc',
    lang: 'en-au',
    sample: 'Our office will be painted next week, so please work from the third floor.',
  },
];

export default function Settings() {
  const { state, updateSettings, update, importData, reset } = useProgress();
  const notify = useNotify();
  const speech = useSpeech(state.settings);
  const fileRef = useRef(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const dayNo = currentDay(state);
  const [restartDay, setRestartDay] = useState(dayNo);
  const target = targetsOf(state);

  const setVoice = (accent, uri) =>
    updateSettings({ voices: { ...state.settings.voices, [accent]: uri || undefined } });

  const exportData = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `toeic650go-backup-${toKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const onImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (data?.version !== 1 || !Array.isArray(data.attempts)) throw new Error('bad');
      importData(data);
      notify('Đã khôi phục dữ liệu từ file');
    } catch {
      notify('File không đúng định dạng backup của toeic650go', 'error');
    }
    e.target.value = '';
  };

  return (
    <>
      <PageHeader
        title="Cài đặt"
        desc="Dữ liệu chỉ lưu trong trình duyệt này. Xuất file backup để chuyển sang máy khác."
      />

      <div className="settings">
        <section className="card">
          <div className="card-title">Mục tiêu</div>
          <p className="muted settings-note">
            Điểm cần đạt khi đi thi. Biểu đồ, kế hoạch và báo cáo cho gia sư đều tính theo mục tiêu này.
          </p>
          <div className="target-pick" role="radiogroup" aria-label="Điểm mục tiêu">
            {TARGET_OPTIONS.map((t) => (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={target.total === t}
                className={`target-opt mono ${target.total === t ? 'on' : ''}`}
                onClick={() => updateSettings({ target: t })}
              >
                {t}
              </button>
            ))}
          </div>
          <p className="secondary settings-note">
            Chia ra: Listening <b className="mono">{target.l}</b> · Reading <b className="mono">{target.r}</b>
          </p>
        </section>

        <section className="card">
          <div className="card-title">Lịch học</div>
          <p className="muted settings-note">
            Lộ trình hiện dài {totalDays(state)} ngày. Ngày thi sau ngày 30 thì phần dư thành vòng tăng cường theo Sổ
            lỗi.
          </p>
          <div className="form two">
            <label className="field">
              <span className="field-label">Ngày bắt đầu (Ngày 1)</span>
              <input
                className="input mono"
                type="date"
                value={state.startDate}
                onChange={(e) => e.target.value && update({ startDate: e.target.value })}
              />
            </label>
            <label className="field">
              <span className="field-label">Ngày thi</span>
              <input
                className="input mono"
                type="date"
                value={state.examDate}
                onChange={(e) => e.target.value && update({ examDate: e.target.value })}
              />
            </label>
          </div>
          <div className="btn-row settings-extend">
            {[7, 14, 30].map((n) => (
              <button
                key={n}
                className="btn btn-sm"
                onClick={() => {
                  const examDate = extendedExamDate(state, n);
                  update({ examDate });
                  notify(`Ngày thi mới: ${formatDate(examDate)}`);
                }}
              >
                Dời thêm {n} ngày
              </button>
            ))}
          </div>
          <div className="restart">
            <label className="field">
              <span className="field-label">Nghỉ vài hôm? Đặt hôm nay là ngày</span>
              <input
                className="input mono"
                type="number"
                min="1"
                max={totalDays(state)}
                value={restartDay}
                onChange={(e) => setRestartDay(Math.max(1, Number(e.target.value) || 1))}
              />
            </label>
            <button
              className="btn"
              disabled={restartDay === dayNo}
              onClick={() => {
                const next = restartAt(state, restartDay);
                update(next);
                notify(`Hôm nay là Ngày ${restartDay}. Ngày thi dời sang ${formatDate(next.examDate)}`);
              }}
            >
              Áp dụng
            </button>
          </div>
          <p className="muted settings-note">
            Hôm nay đang là Ngày {dayNo}. Ngày thi dời theo cùng số ngày để lộ trình không bị ngắn lại. Một ngày học
            tính tới 4 giờ sáng hôm sau.
          </p>
        </section>

        <section className="card">
          <div className="card-title">Giọng đọc phần nghe</div>
          <p className="muted settings-note">
            {speech.supported
              ? `Máy có ${speech.voices.length} giọng tiếng Anh. Edge thường có nhiều giọng tự nhiên nhất.`
              : 'Trình duyệt này không hỗ trợ đọc. Hãy dùng Chrome hoặc Edge.'}
          </p>
          <div className="voice-list">
            {ACCENTS.map((a) => {
              const options = speech.voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith(a.lang));
              const auto = pickVoice(speech.voices, a.key, 'N', {}, state.settings.localVoices);
              return (
                <div key={a.key} className="voice-row">
                  <span className="voice-label">{a.label}</span>
                  <select
                    className="select"
                    value={state.settings.voices?.[a.key] ?? ''}
                    onChange={(e) => setVoice(a.key, e.target.value)}
                  >
                    <option value="">Tự chọn{auto ? ` (${auto.name})` : ''}</option>
                    {options.map((v) => (
                      <option key={v.voiceURI} value={v.voiceURI}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                  <button
                    className="btn btn-icon"
                    onClick={() => speech.play(a.key, [{ s: 'N', a: a.key, t: a.sample }])}
                    aria-label={`Nghe thử ${a.label}`}
                    disabled={!speech.supported}
                  >
                    <Volume2 size={16} strokeWidth={1.5} />
                  </button>
                </div>
              );
            })}
          </div>
          <div className="form two">
            <div className="field">
              <span className="field-label">Tốc độ</span>
              <div className="segmented">
                {[0.8, 0.9, 0.95, 1].map((r) => (
                  <button
                    key={r}
                    className={state.settings.rate === r ? 'on' : ''}
                    onClick={() => updateSettings({ rate: r })}
                  >
                    <span className="mono">{r}×</span>
                  </button>
                ))}
              </div>
            </div>
            <label className="check settings-check">
              <input
                type="checkbox"
                checked={state.settings.strictListening}
                onChange={(e) => updateSettings({ strictListening: e.target.checked })}
              />
              Bài test chỉ cho nghe một lần
            </label>
            <label className="check settings-check">
              <input
                type="checkbox"
                checked={Boolean(state.settings.localVoices)}
                onChange={(e) => updateSettings({ localVoices: e.target.checked })}
              />
              Ưu tiên giọng cài sẵn trên máy
            </label>
            <p className="muted settings-note">
              Giọng có chữ Online (Natural) tự nhiên hơn nhưng đọc qua mạng, mạng chập chờn thì bị giật. Bật mục này nếu
              hay nghe không rõ. Sau khi nộp bài, bấm nút loa ở từng câu trong Transcript để nghe lại riêng câu đó.
            </p>
          </div>
        </section>

        <section className="card">
          <div className="card-title">Dữ liệu</div>
          <p className="muted settings-note">
            {state.attempts.length} lần làm bài · {Object.keys(state.mistakes).length} câu trong Sổ lỗi ·{' '}
            {Object.keys(state.vocab).length} thẻ từ đã ôn · {state.ets.length} phiếu ETS
          </p>
          <div className="btn-row">
            <button className="btn" onClick={exportData}>
              <Download size={16} strokeWidth={1.5} />
              Xuất file backup
            </button>
            <button className="btn" onClick={() => fileRef.current?.click()}>
              <Upload size={16} strokeWidth={1.5} />
              Nhập file backup
            </button>
            <input ref={fileRef} type="file" accept="application/json" hidden onChange={onImport} />
            <button className="btn btn-ghost btn-danger" onClick={() => setConfirmReset(true)}>
              Xóa toàn bộ dữ liệu
            </button>
          </div>
        </section>
      </div>

      <Modal
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Xóa toàn bộ dữ liệu?"
        actions={
          <>
            <button className="btn" onClick={() => setConfirmReset(false)}>
              Giữ lại
            </button>
            <button
              className="btn btn-danger"
              onClick={() => {
                reset();
                setConfirmReset(false);
                notify('Đã xóa dữ liệu, lộ trình bắt đầu lại từ hôm nay');
              }}
            >
              Xóa hết
            </button>
          </>
        }
      >
        <p className="secondary">Mọi bài làm, Sổ lỗi, thẻ từ và phiếu ETS sẽ mất. Nên xuất file backup trước.</p>
      </Modal>
    </>
  );
}
