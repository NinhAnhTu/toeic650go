import Bubble from './Bubble.jsx';

/*
  Phiếu trả lời OMR bên cạnh đề. Tô trực tiếp trên phiếu hoặc bấm số câu để cuộn tới câu đó.
  rows: [{ key, number, choices, part }]
  marks: { [key]: index }, keyMarks (khi đã chấm): { [key]: index đúng }
*/
export default function AnswerSheet({ rows, marks, keyMarks, onMark, onJump, readOnly, active }) {
  const sections = [
    { name: 'Listening', rows: rows.filter((r) => r.part <= 4) },
    { name: 'Reading', rows: rows.filter((r) => r.part >= 5) },
  ].filter((s) => s.rows.length);

  return (
    <div className="omr">
      {sections.map((s) => (
        <div key={s.name} className="omr-section">
          <div className={`omr-label ${s.name === 'Listening' ? 'listen' : 'read'}`}>{s.name}</div>
          <div className="omr-grid">
            {s.rows.map((r) => {
              const mine = marks[r.key];
              const correct = keyMarks?.[r.key];
              const graded = keyMarks && correct != null;
              return (
                <div key={r.key} className={`omr-row ${active === r.key ? 'active' : ''}`}>
                  <button type="button" className="omr-num code" onClick={() => onJump?.(r)} tabIndex={onJump ? 0 : -1}>
                    {r.number}
                  </button>
                  {Array.from({ length: r.choices }, (_, i) => {
                    let state = 'empty';
                    if (graded) {
                      if (i === correct && mine === correct) state = 'correct';
                      else if (i === mine) state = 'wrong';
                      else if (i === correct) state = 'key';
                    } else if (mine === i) state = 'filled';
                    return (
                      <Bubble
                        key={i}
                        as="button"
                        type="button"
                        size="sm"
                        index={i}
                        state={state}
                        aria-label={`Câu ${r.number} đáp án ${'ABCD'[i]}`}
                        onClick={() => !readOnly && onMark?.(r, i)}
                        disabled={readOnly}
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
