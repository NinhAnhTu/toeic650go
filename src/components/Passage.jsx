// Văn bản Part 6–7: email, thông báo, quảng cáo, chuỗi tin nhắn.
// Chỗ trống {{n}} thay bằng số câu thật trong bộ đề.
function renderText(text, blanks) {
  const paragraphs = text.split(/\n{2,}/);
  return paragraphs.map((p, pi) => {
    const lines = p.split('\n');
    return (
      <p key={pi}>
        {lines.map((line, li) => (
          <span key={li}>
            {line.split(/(\{\{\d+\}\})/).map((part, i) => {
              const m = part.match(/^\{\{(\d+)\}\}$/);
              if (!m) return part;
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
  });
}

export default function Passage({ passage, blanks }) {
  if (passage.kind === 'chat') {
    return (
      <div className="passage passage-chat">
        {passage.messages.map((m, i) => (
          <div key={i} className="chat-msg">
            <div className="chat-meta">
              <b>{m.name}</b> <span className="mono">{m.time}</span>
            </div>
            <div className="chat-text">{m.text}</div>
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
      <div className="passage-body">{renderText(passage.body ?? '', blanks)}</div>
    </div>
  );
}
