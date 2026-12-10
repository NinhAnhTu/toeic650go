import { Marked } from './TextTools.jsx';

// Văn bản Part 6–7: email, thông báo, quảng cáo, chuỗi tin nhắn.
// Chỗ trống {{n}} thay bằng số câu thật trong bộ đề.
// vi: bản dịch, tách đoạn bằng dòng trống giống body; hiện ngay dưới đoạn tiếng Anh tương ứng.
function renderText(text, blanks, vi) {
  const paragraphs = text.split(/\n{2,}/);
  const viParas = vi ? vi.split(/\n{2,}/) : [];
  return paragraphs.flatMap((p, pi) => {
    const lines = p.split('\n');
    const para = (
      <p key={pi}>
        {lines.map((line, li) => (
          <span key={li}>
            {line.split(/(\{\{\d+\}\})/).map((part, i) => {
              const m = part.match(/^\{\{(\d+)\}\}$/);
              if (!m) return <Marked key={i} text={part} />;
              const n = blanks?.[Number(m[1]) - 1];
              return (
                <span key={i} className="blank" id={n ? `blank-${n}` : undefined}>
                  {n ?? '—'}
                </span>
              );
            })}
            {li < lines.length - 1 && <br />}
          </span>
        ))}
      </p>
    );
    if (!viParas[pi]) return [para];
    return [
      para,
      <p key={`vi${pi}`} className="passage-vi">
        {viParas[pi]}
      </p>,
    ];
  });
}

export default function Passage({ passage, blanks, showVi }) {
  if (passage.kind === 'chat') {
    return (
      <div className="passage passage-chat">
        {passage.messages.map((m, i) => (
          <div key={i} className="chat-msg">
            <div className="chat-meta">
              <b>{m.name}</b> <span className="mono">{m.time}</span>
            </div>
            <div className="chat-text">
              <Marked text={m.text} />
            </div>
            {showVi && m.vi && <div className="passage-vi">{m.vi}</div>}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className={`passage passage-${passage.kind}`}>
      {passage.meta && (
        <dl className="passage-meta">
          {passage.meta.map(([k, v]) => (
            <div key={k}>
              <dt>{k}:</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      )}
      {passage.heading && <h3 className="passage-heading">{passage.heading}</h3>}
      <div className="passage-body">{renderText(passage.body ?? '', blanks, showVi ? passage.vi : null)}</div>
    </div>
  );
}
