import { useEffect, useRef, useState } from 'react';

/*
  "Đường lên 650": điểm ước lượng theo ngày học.
  Đường xanh là điểm thật, nét đứt là kế hoạch tuyến tính tới ngày thi, dải dạ quang là mục tiêu.
  Trục ngang dài theo lộ trình thật (30 ngày hoặc hơn nếu dời ngày thi).
  Đo bề rộng thật để chữ trên trục luôn đúng cỡ.
*/
const H = 280;
const PAD = { l: 40, r: 12, t: 24, b: 32 };

export default function ScoreChart({ points, today, total = 30, baseline = 450, target = 650 }) {
  const ref = useRef(null);
  const [W, setW] = useState(720);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([entry]) => setW(Math.max(280, Math.round(entry.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const values = points.map((p) => p.total);
  const yMin = Math.min(300, ...values.map((v) => Math.floor((v - 50) / 100) * 100));
  const yMax = Math.max(
    800,
    Math.ceil((target + 50) / 100) * 100,
    ...values.map((v) => Math.ceil((v + 50) / 100) * 100)
  );
  const start = points[0]?.total ?? baseline;
  const narrow = W < 520;

  const x = (day) => PAD.l + ((Math.min(total, Math.max(1, day)) - 1) / (total - 1)) * (W - PAD.l - PAD.r);
  const y = (v) => PAD.t + (1 - (v - yMin) / (yMax - yMin)) * (H - PAD.t - PAD.b);

  const ticks = [];
  for (let v = yMin; v <= yMax; v += 100) ticks.push(v);
  // Mốc trục ngang: ngày 1, mỗi tuần (hoặc 2 tuần nếu lộ trình dài), ngày cuối
  const step = total > 45 ? 14 : 7;
  const days = [1];
  if (narrow) days.push(Math.round(total / 2));
  else for (let d = step; d < total; d += step) if (total - d >= 4) days.push(d);
  days.push(total);

  const line = points.map((p) => `${x(p.day)},${y(p.total)}`).join(' ');
  const area =
    points.length > 1
      ? `M${x(points[0].day)},${y(yMin)} L${line.replaceAll(' ', ' L')} L${x(points[points.length - 1].day)},${y(yMin)} Z`
      : null;
  const last = points[points.length - 1];

  return (
    <div ref={ref} className="score-chart-wrap">
      <svg
        className="score-chart"
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Biểu đồ điểm ước lượng, mục tiêu ${target}`}
      >
        {ticks.map((v) => (
          <g key={v}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" className="axis">
              {v}
            </text>
          </g>
        ))}
        {days.map((d) => (
          <text
            key={d}
            x={x(d)}
            y={H - 10}
            textAnchor={d === 1 ? 'start' : d === total ? 'end' : 'middle'}
            className="axis"
          >
            Ngày {d}
          </text>
        ))}

        <line x1={x(today)} x2={x(today)} y1={PAD.t} y2={H - PAD.b} className="today" />

        <rect
          x={PAD.l}
          width={W - PAD.l - PAD.r}
          y={y(target + 12)}
          height={y(target - 12) - y(target + 12)}
          className="target-band"
        />
        <line x1={PAD.l} x2={W - PAD.r} y1={y(target)} y2={y(target)} className="target" />
        <text x={W - PAD.r} y={y(target) - 8} textAnchor="end" className="target-label">
          Mục tiêu {target}
        </text>

        <line x1={x(1)} y1={y(start)} x2={x(total)} y2={y(target)} className="plan" />
        {total > 30 && <line x1={x(30)} x2={x(30)} y1={PAD.t} y2={H - PAD.b} className="boost-start" />}

        {area && <path d={area} className="area" />}
        {points.length > 1 && <polyline points={line} className="actual" />}
        {points.map((p, i) => (
          <circle
            key={i}
            cx={x(p.day)}
            cy={y(p.total)}
            r={p === last ? 5.5 : 4}
            className={p === last ? 'pt last' : 'pt'}
          >
            <title>{`${p.label}: ${p.total} (L ${p.l}, R ${p.r})`}</title>
          </circle>
        ))}
        {last && (
          <text
            x={x(last.day) + (last.day < 3 ? 10 : 0)}
            y={y(last.total) - 12}
            textAnchor={last.day > total - 4 ? 'end' : last.day < 3 ? 'start' : 'middle'}
            className="pt-label"
          >
            {last.total}
          </text>
        )}
      </svg>
    </div>
  );
}
