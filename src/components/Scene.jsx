/*
  Tranh Part 1 vẽ bằng SVG, tông chì trên giấy như ảnh trong đề in.
  Mỗi tranh có một khung 480×300.
*/
const INK = '#3a3530';
const WALL = '#e6ebf5';
const FLOOR = '#d3dae9';
const WOOD = '#cdbfab';
const SKIN = '#d8c1a5';

function Frame({ children, label }) {
  return (
    <svg className="scene" viewBox="0 0 480 300" role="img" aria-label={label}>
      <rect width="480" height="300" fill={WALL} />
      {children}
    </svg>
  );
}

function Desk() {
  return (
    <Frame label="Tranh câu hỏi Part 1">
      <rect y="236" width="480" height="64" fill={FLOOR} />
      {/* cửa sổ */}
      <rect x="300" y="36" width="140" height="108" rx="4" fill="#f7f9fd" stroke={INK} strokeWidth="2" />
      <path d="M370 36v108M300 90h140" stroke={INK} strokeWidth="2" />
      {/* bàn */}
      <rect x="226" y="188" width="226" height="12" rx="2" fill={WOOD} stroke={INK} strokeWidth="2" />
      <rect x="240" y="200" width="10" height="68" fill="#a89a86" stroke={INK} strokeWidth="2" />
      <rect x="426" y="200" width="10" height="68" fill="#a89a86" stroke={INK} strokeWidth="2" />
      {/* laptop nhìn nghiêng, màn hình hướng về người */}
      <rect x="252" y="182" width="74" height="6" rx="2" fill="#9c9385" stroke={INK} strokeWidth="1.5" />
      <path d="M322 186 L340 128 L346 130 L328 186 Z" fill="#4a443d" stroke={INK} strokeWidth="1.5" />
      {/* cốc và chậu cây */}
      <rect x="364" y="164" width="18" height="24" rx="3" fill="#f7f9fd" stroke={INK} strokeWidth="2" />
      <path d="M382 170c8 0 8 12 0 12" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M404 188l4-22h24l4 22z" fill="#b7a58e" stroke={INK} strokeWidth="2" />
      <ellipse
        cx="412"
        cy="150"
        rx="8"
        ry="16"
        fill="#8b9484"
        stroke={INK}
        strokeWidth="1.5"
        transform="rotate(-20 412 150)"
      />
      <ellipse
        cx="428"
        cy="148"
        rx="8"
        ry="18"
        fill="#7d8676"
        stroke={INK}
        strokeWidth="1.5"
        transform="rotate(18 428 148)"
      />
      {/* ghế */}
      <rect x="126" y="146" width="12" height="76" rx="5" fill="#5f574d" stroke={INK} strokeWidth="2" />
      <rect x="128" y="212" width="78" height="10" rx="4" fill="#5f574d" stroke={INK} strokeWidth="2" />
      <rect x="162" y="222" width="8" height="40" fill="#5f574d" />
      <path d="M134 266h66" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      {/* người phụ nữ ngồi gõ phím, nhìn nghiêng */}
      <path d="M188 214 L246 216" stroke="#4a443d" strokeWidth="16" strokeLinecap="round" />
      <path d="M246 216 L250 262" stroke="#4a443d" strokeWidth="13" strokeLinecap="round" />
      <path d="M244 266h20" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <rect x="150" y="144" width="44" height="74" rx="18" fill="#8a8f96" stroke={INK} strokeWidth="2" />
      <path
        d="M182 160 Q200 196 214 190 L266 184"
        fill="none"
        stroke="#8a8f96"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M182 160 Q200 196 214 190 L266 184"
        fill="none"
        stroke={INK}
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.4"
      />
      <circle cx="270" cy="183" r="5" fill={SKIN} stroke={INK} strokeWidth="1.5" />
      <path d="M160 108 q14 -22 36 -4 q4 22 -2 30 l-26 2 q-14 20 -18 42 q-6 -40 10 -70z" fill="#2f2a26" />
      <circle cx="184" cy="122" r="17" fill={SKIN} stroke={INK} strokeWidth="2" />
      <path d="M166 112 q14 -18 34 -6 q-12 2 -22 10 q-6 8 -12 6z" fill="#2f2a26" />
      <rect x="191" y="116" width="11" height="8" rx="2" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M191 119h-10" stroke={INK} strokeWidth="1.5" />
    </Frame>
  );
}

const SHELF_BOXES = [
  // [unitX, shelfY, [[x, w, h]...]]
  [
    56,
    96,
    [
      [8, 44, 34],
      [56, 52, 42],
      [112, 40, 28],
    ],
  ],
  [
    56,
    156,
    [
      [6, 60, 44],
      [70, 38, 30],
      [112, 44, 44],
    ],
  ],
  [
    56,
    216,
    [
      [10, 70, 48],
      [84, 64, 40],
    ],
  ],
  [
    268,
    96,
    [
      [10, 50, 40],
      [64, 42, 32],
      [110, 46, 46],
    ],
  ],
  [
    268,
    156,
    [
      [6, 40, 30],
      [50, 56, 46],
      [110, 48, 36],
    ],
  ],
  [
    268,
    216,
    [
      [8, 52, 44],
      [64, 52, 44],
      [120, 36, 30],
    ],
  ],
];

function Shelves() {
  return (
    <Frame label="Tranh câu hỏi Part 1">
      <rect y="262" width="480" height="38" fill={FLOOR} />
      {[56, 268].map((x) => (
        <g key={x}>
          <rect x={x - 6} y="36" width="8" height="230" fill="#7a7062" stroke={INK} strokeWidth="1.5" />
          <rect x={x + 160} y="36" width="8" height="230" fill="#7a7062" stroke={INK} strokeWidth="1.5" />
          {[96, 156, 216].map((y) => (
            <rect key={y} x={x - 6} y={y} width="174" height="7" fill="#8c8273" stroke={INK} strokeWidth="1.5" />
          ))}
        </g>
      ))}
      {SHELF_BOXES.map(([ux, sy, boxes]) =>
        boxes.map(([bx, w, h], i) => (
          <g key={`${ux}-${sy}-${i}`}>
            <rect
              x={ux + bx}
              y={sy - h}
              width={w}
              height={h}
              rx="1.5"
              fill={i % 2 ? '#c4a57a' : '#cfb289'}
              stroke={INK}
              strokeWidth="1.5"
            />
            <path d={`M${ux + bx + w / 2} ${sy - h}v${h * 0.35}`} stroke="#9c7f57" strokeWidth="4" />
            <path
              d={`M${ux + bx + 6} ${sy - 10}h${Math.min(16, w - 12)}`}
              stroke={INK}
              strokeWidth="1.5"
              opacity="0.5"
            />
          </g>
        ))
      )}
    </Frame>
  );
}

function Person({ x, shirt, hair, long }) {
  return (
    <g>
      <rect x={x - 22} y="146" width="44" height="58" rx="16" fill={shirt} stroke={INK} strokeWidth="2" />
      {long && <path d={`M${x - 18} ${116} q18 -26 36 0 l2 30 h-40z`} fill={hair} />}
      <circle cx={x} cy="124" r="16" fill={SKIN} stroke={INK} strokeWidth="2" />
      <path d={`M${x - 16} ${120} q16 -24 32 0 q-16 -8 -32 0z`} fill={hair} />
    </g>
  );
}

function Meeting() {
  return (
    <Frame label="Tranh câu hỏi Part 1">
      <rect y="250" width="480" height="50" fill={FLOOR} />
      {/* màn chiếu có biểu đồ */}
      <rect x="318" y="34" width="134" height="92" rx="4" fill="#f7f9fd" stroke={INK} strokeWidth="2" />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={338 + i * 26}
          y={104 - [24, 40, 32, 56][i]}
          width="14"
          height={[24, 40, 32, 56][i]}
          fill="#9a9184"
        />
      ))}
      <path d="M332 106h108" stroke={INK} strokeWidth="1.5" />
      {/* người đứng thuyết trình */}
      <path d="M312 150 L330 108" stroke="#5c6670" strokeWidth="10" strokeLinecap="round" />
      <circle cx="332" cy="104" r="5" fill={SKIN} stroke={INK} strokeWidth="1.5" />
      <rect x="282" y="140" width="40" height="70" rx="15" fill="#5c6670" stroke={INK} strokeWidth="2" />
      <path d="M292 208v48M312 208v48" stroke="#3f3a34" strokeWidth="12" strokeLinecap="round" />
      <circle cx="302" cy="118" r="16" fill={SKIN} stroke={INK} strokeWidth="2" />
      <path d="M286 114 q16 -22 32 0 q-16 -6 -32 0z" fill="#3a332d" />
      {/* người ngồi */}
      <Person x={78} shirt="#9aa1a8" hair="#2f2a26" long />
      <Person x={146} shirt="#b5aa98" hair="#4a3f35" />
      <Person x={214} shirt="#7f8a80" hair="#2f2a26" long />
      {/* bàn họp */}
      <rect x="40" y="196" width="240" height="12" rx="2" fill={WOOD} stroke={INK} strokeWidth="2" />
      <rect x="52" y="208" width="216" height="44" fill="#d9cfbf" stroke={INK} strokeWidth="2" />
      <rect x="62" y="186" width="30" height="10" rx="1" fill="#f7f9fd" stroke={INK} strokeWidth="1.5" />
      <rect x="128" y="188" width="36" height="8" rx="1" fill="#6f675d" stroke={INK} strokeWidth="1.5" />
      <rect x="196" y="186" width="26" height="10" rx="1" fill="#f7f9fd" stroke={INK} strokeWidth="1.5" />
      <rect x="238" y="180" width="12" height="16" rx="2" fill="#f7f9fd" stroke={INK} strokeWidth="1.5" />
    </Frame>
  );
}

const SCENES = { desk: Desk, shelves: Shelves, meeting: Meeting };

export default function Scene({ name }) {
  const Comp = SCENES[name];
  return Comp ? <Comp /> : null;
}
