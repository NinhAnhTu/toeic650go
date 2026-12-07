// Ngày dạng chuỗi YYYY-MM-DD theo giờ máy, tránh lệch múi giờ khi so sánh.
export function toKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function fromKey(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(key, n) {
  const d = fromKey(key);
  d.setDate(d.getDate() + n);
  return toKey(d);
}

export function diffDays(a, b) {
  return Math.round((fromKey(b) - fromKey(a)) / 86400000);
}

// Ngày thứ mấy trong lộ trình (1-based), tính từ ngày bắt đầu
export function dayNumber(startKey, key = toKey()) {
  return diffDays(startKey, key) + 1;
}

export function formatDate(key) {
  const d = fromKey(key);
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
}

export function formatLong(key) {
  const d = fromKey(key);
  const wd = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'][d.getDay()];
  return `${wd}, ${d.getDate()} tháng ${d.getMonth() + 1}`;
}

export function formatClock(sec) {
  const s = Math.max(0, Math.round(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(r).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

// Chuỗi ngày học liên tiếp, tính tới hôm nay (hoặc hôm qua nếu hôm nay chưa học)
export function streak(log = {}, today = toKey()) {
  let key = log[today] ? today : addDays(today, -1);
  let n = 0;
  while (log[key]) {
    n += 1;
    key = addDays(key, -1);
  }
  return n;
}
