import { useState } from 'react';
import { Languages, Volume2 } from 'lucide-react';
import Bubble from './Bubble.jsx';
import TextTools, { Marked } from './TextTools.jsx';
import AudioPlayer from './AudioPlayer.jsx';
import Passage from './Passage.jsx';
import Scene from './Scene.jsx';
import Highlight from './Highlight.jsx';
import { LETTERS } from '../content/indexer.js';
import { PART_NAMES, tagName } from '../content/tags.js';

// Script nghe đầy đủ của một nhóm câu, gồm cả các đáp án được đọc ở Part 1–2
export function audioLines(group) {
  if (group.part === 1) {
    const q = group.questions[0];
    return q.options.map((o, i) => ({
      s: 'N',
      a: group.accent ?? 'gb',
      t: `${LETTERS[i]}. ${o}`,
      vi: q.optionsVi?.[i],
    }));
  }
  if (group.part === 2) {
    const r = group.responder ?? { s: 'M', a: 'us' };
    const q = group.questions[0];
    return [...group.audio, ...q.options.map((o, i) => ({ ...r, t: `${LETTERS[i]}. ${o}`, vi: q.optionsVi?.[i] }))];
  }
  return group.audio ?? [];
}

const SPEAKER = { M: 'Nam', W: 'Nữ', N: 'Người đọc' };
const ACCENT = { us: 'Mỹ', gb: 'Anh', au: 'Úc', ca: 'Canada' };

function Stem({ text }) {
  const parts = text.split('-------');
  return (
    <p className="q-stem">
      {parts.map((p, i) => (
        <span key={i}>
          {p}
          {i < parts.length - 1 && <span className="stem-blank" aria-label="chỗ trống" />}
        </span>
      ))}
    </p>
  );
}

export default function QuestionGroup({
  group,
  numbers,
  answers,
  onAnswer,
  submitted,
  speech,
  strict,
  plays,
  onPlayed,
  revealOptions,
  lookup = true,
  day = null,
}) {
  const [showVi, setShowVi] = useState(false);
  const hasVi = group.passages?.some((p) => p.vi || p.messages?.some((m) => m.vi));
  const listening = group.part <= 4;
  const hideOptionText = (group.part === 1 || group.part === 2) && !submitted && !revealOptions;
  const first = numbers[0];
  const last = numbers[numbers.length - 1];

  return (
    <section className="qgroup" aria-label={`Part ${group.part}, câu ${first}${last !== first ? `–${last}` : ''}`}>
      <header className="qgroup-head">
        <span className={`tag ${listening ? 'listen' : 'read'}`}>Part {group.part}</span>
        <span className="muted">{PART_NAMES[group.part]}</span>
        {submitted && hasVi && (
          <button
            type="button"
            className={`btn btn-sm btn-ghost vi-toggle ${showVi ? 'on' : ''}`}
            onClick={() => setShowVi((v) => !v)}
            aria-pressed={showVi}
          >
            <Languages size={14} strokeWidth={1.5} />
            {showVi ? 'Ẩn bản dịch' : 'Bản dịch'}
          </button>
        )}
        <span className="mono muted qgroup-range">
          Câu {first}
          {last !== first ? `–${last}` : ''}
        </span>
      </header>

      {listening && (
        <AudioPlayer
          id={group.id}
          lines={audioLines(group)}
          speech={speech}
          plays={plays}
          onPlayed={onPlayed}
          strict={strict}
          submitted={submitted}
        />
      )}

      {group.part === 1 && (
        <div className="scene-wrap">
          <Scene name={group.scene} />
        </div>
      )}

      {group.passages && (
        <TextTools scope={group.id} lookup={lookup} day={day}>
          <div className={`passages ${group.passages.length > 1 ? 'multi' : ''}`}>
            {group.passages.map((p, i) => (
              <Passage key={i} passage={p} blanks={group.part === 6 ? numbers : undefined} showVi={showVi} />
            ))}
          </div>
          {!submitted && lookup && <p className="muted tt-hint">Bôi đen chữ để tô sáng, ghi chú hoặc lưu từ</p>}
        </TextTools>
      )}

      <div className="questions">
        {group.questions.map((q, qi) => {
          const n = numbers[qi];
          const choice = answers[q.id];
          const right = choice === q.answer;
          return (
            <div key={q.id} className={`question ${submitted ? (right ? 'is-right' : 'is-wrong') : ''}`} id={`q-${n}`}>
              <div className="q-top">
                <span className="q-num mono">{n}</span>
                {q.stem ? (
                  <Stem text={q.stem} />
                ) : group.part === 6 ? (
                  <p className="q-stem muted">Chọn đáp án cho chỗ trống {n}</p>
                ) : (
                  <p className="q-stem muted">
                    {hideOptionText
                      ? 'Nghe và chọn đáp án đúng'
                      : group.part === 2
                        ? group.audio[0].t
                        : 'Chọn câu mô tả đúng nhất bức tranh'}
                  </p>
                )}
              </div>

              <div className={`options ${hideOptionText ? 'compact' : ''}`} role="radiogroup" aria-label={`Câu ${n}`}>
                {q.options.map((opt, i) => {
                  let state = 'empty';
                  if (submitted) {
                    if (i === q.answer && choice === q.answer) state = 'correct';
                    else if (i === choice) state = 'wrong';
                    else if (i === q.answer) state = 'key';
                  } else if (choice === i) state = 'filled';
                  return (
                    <button
                      key={i}
                      type="button"
                      role="radio"
                      aria-checked={choice === i}
                      className={`option ${choice === i ? 'chosen' : ''} ${submitted && state === 'wrong' ? 'shake' : ''}`}
                      onClick={() => !submitted && onAnswer(q.id, i)}
                      disabled={submitted}
                    >
                      <Bubble index={i} state={state} />
                      {!hideOptionText && <span className="option-text">{opt}</span>}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="explain rise">
                  <div className="explain-head">
                    <span className={`tag ${right ? 'ok' : 'bad'}`}>
                      <span className="dot" />
                      {right ? 'Đúng' : choice == null ? 'Bỏ trống' : 'Sai'}
                    </span>
                    <span className="tag">{tagName(q.tag)}</span>
                    {!right && (
                      <span className="muted">
                        Đáp án <b className="mono">({LETTERS[q.answer]})</b>
                      </span>
                    )}
                  </div>
                  <p>
                    <Highlight text={q.explain} />
                  </p>
                  {q.vi && <p className="explain-vi">{q.vi}</p>}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {submitted && listening && (
        <details className="transcript">
          <summary>Transcript và bản dịch</summary>
          <TextTools scope={group.id} lookup day={day}>
            {audioLines(group).map((l, i) => {
              const id = `${group.id}:${i}`;
              const on = speech.speaking && speech.current === id;
              return (
                <div key={i} className={`tline ${on ? 'on' : ''}`}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-icon btn-sm tline-play"
                    onClick={() => (on ? speech.stop() : speech.play(id, [l]))}
                    aria-label={`Nghe lại câu ${i + 1}`}
                    disabled={!speech.supported}
                  >
                    <Volume2 size={16} strokeWidth={1.5} />
                  </button>
                  <div className="tline-body">
                    <span className="tline-who muted">
                      {SPEAKER[l.s]} · {ACCENT[l.a] ?? 'Mỹ'}
                    </span>
                    <p className="tline-en">
                      <Marked text={l.t} />
                    </p>
                    {l.vi && <p className="tline-vi">{l.vi}</p>}
                  </div>
                </div>
              );
            })}
            <p className="muted tt-hint">Bấm loa để nghe lại từng câu. Bôi đen chữ để lưu từ hoặc ghi chú</p>
          </TextTools>
        </details>
      )}
    </section>
  );
}
