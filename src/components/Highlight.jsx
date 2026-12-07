// Tô dạ quang các cụm trong ngoặc kép của lời giải, ví dụ "putting on", để mắt bắt ngay từ khóa
export default function Highlight({ text }) {
  if (!text) return null;
  return text
    .split(/("[^"]+"|“[^”]+”)/g)
    .map((part, i) => (/^["“].+["”]$/.test(part) ? <mark key={i}>{part.slice(1, -1)}</mark> : part));
}
