import type { CSSProperties } from 'react'
import { AnimatedLondonBus } from './AnimatedLondonBus'
import { CloudLayer, FlyingBirds } from './LondonAtmosphere'
import { VictorianLamp } from './VictorianLamp'

const BASELINE = 756

interface HouseSpec {
  x: number
  w: number
  h: number
  body: string
  roof: string
  doorColor: string
  roofType: 'mansard' | 'gable'
  doorPos: 'left' | 'right'
  shop?: {
    name: string
    band: string
    awningA: string
    awningB: string
  }
}

const HOUSES: HouseSpec[] = [
  { x: -14, w: 118, h: 360, body: '#E3D1B4', roof: '#4a4039', doorColor: '#22384d', roofType: 'mansard', doorPos: 'left' },
  { x: 104, w: 126, h: 318, body: '#cda9a2', roof: '#403832', doorColor: '#6b2a32', roofType: 'gable', doorPos: 'right' },
  {
    x: 230,
    w: 122,
    h: 348,
    body: '#efe4cf',
    roof: '#4a4039',
    doorColor: '#192c40',
    roofType: 'mansard',
    doorPos: 'right',
    shop: { name: 'TEA ROOM', band: '#722f37', awningA: '#722f37', awningB: '#f1e5cf' },
  },
  { x: 352, w: 132, h: 300, body: '#b9c1b3', roof: '#3b3935', doorColor: '#722f37', roofType: 'gable', doorPos: 'left' },
  {
    x: 484,
    w: 124,
    h: 352,
    body: '#e7d5b6',
    roof: '#463d36',
    doorColor: '#192c40',
    roofType: 'mansard',
    doorPos: 'right',
    shop: { name: 'BOOKS & PRINTS', band: '#192c40', awningA: '#192c40', awningB: '#efe3cc' },
  },
  { x: 608, w: 128, h: 308, body: '#d9b9aa', roof: '#403832', doorColor: '#2f5d62', roofType: 'gable', doorPos: 'left' },
  { x: 736, w: 126, h: 344, body: '#eee1c8', roof: '#4a4039', doorColor: '#a52a35', roofType: 'mansard', doorPos: 'right' },
  { x: 862, w: 150, h: 322, body: '#c3b0a2', roof: '#3b3935', doorColor: '#192c40', roofType: 'gable', doorPos: 'left' },
]

const CREAM = '#f4ecdc'
const GLASS_DIM = '#4c5b66'
const GLASS_LIT = '#f0c987'

function windowLit(houseIndex: number, floor: number, col: number): boolean {
  return (houseIndex * 7 + floor * 3 + col * 5) % 4 === 0
}

function WindowUnit({
  x,
  y,
  w = 24,
  h = 40,
  lit,
}: {
  x: number
  y: number
  w?: number
  h?: number
  lit: boolean
}) {
  return (
    <g>
      <rect x={x - 3} y={y - 3} width={w + 6} height={h + 6} fill={CREAM} />
      <rect x={x} y={y} width={w} height={h} fill={lit ? GLASS_LIT : GLASS_DIM} opacity={lit ? 0.95 : 0.86} />
      <rect x={x} y={y} width={w} height={h * 0.42} fill={CREAM} opacity="0.16" />
      {lit && <rect x={x + 4} y={y + h * 0.55} width={w - 8} height={h * 0.34} fill="#ffe3aa" opacity="0.4" />}
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={CREAM} strokeWidth="2" />
      <line x1={x} y1={y + h * 0.44} x2={x + w} y2={y + h * 0.44} stroke={CREAM} strokeWidth="2" />
      <rect x={x - 4} y={y + h + 3} width={w + 8} height="3.2" fill={CREAM} opacity="0.85" />
    </g>
  )
}

function HouseBlock({ house, index }: { house: HouseSpec; index: number }) {
  const { x, w, h, body, roof, doorColor, roofType, doorPos, shop } = house
  const roofY = BASELINE - h
  const groundTop = BASELINE - 104

  // baris jendela
  const windows: Array<{ x: number; y: number; lit: boolean }> = []
  const cols = [x + 18, x + w / 2 - 12, x + w - 42]
  let floor = 0
  for (let y = roofY + 28; y + 40 <= groundTop - 8; y += 66, floor++) {
    cols.forEach((wx, col) => windows.push({ x: wx, y, lit: windowLit(index, floor, col) }))
  }

  // pintu utama
  const doorW = 30
  const doorX = doorPos === 'left' ? x + 20 : x + w - 20 - doorW

  return (
    <g>
      {/* badan rumah */}
      <rect x={x} y={roofY} width={w} height={h} fill={body} />

      {/* atap */}
      {roofType === 'mansard' ? (
        <>
          <rect x={x - 2} y={roofY - 18} width={w + 4} height="18" fill={roof} />
          <rect x={x - 2} y={roofY} width={w + 4} height="5" fill={CREAM} opacity="0.8" />
          <rect x={x + 16} y={roofY - 44} width="17" height="28" fill={roof} />
          <rect x={x + 19} y={roofY - 52} width="5" height="9" fill={roof} />
          <rect x={x + 26} y={roofY - 50} width="5" height="7" fill={roof} />
          <rect x={x + w - 42} y={roofY - 40} width="17" height="24" fill={roof} />
          <rect x={x + w - 39} y={roofY - 48} width="5" height="9" fill={roof} />
          <rect x={x + w - 32} y={roofY - 46} width="5" height="7" fill={roof} />
        </>
      ) : (
        <>
          <path d={`M ${x - 6} ${roofY} L ${x + w / 2} ${roofY - 34} L ${x + w + 6} ${roofY} Z`} fill={roof} />
          <rect x={x - 2} y={roofY} width={w + 4} height="5" fill={CREAM} opacity="0.8" />
          <rect x={x + w - 34} y={roofY - 44} width="17" height="26" fill={roof} />
          <rect x={x + w - 31} y={roofY - 52} width="5" height="9" fill={roof} />
          <rect x={x + w - 24} y={roofY - 50} width="5" height="7" fill={roof} />
        </>
      )}

      {/* garis lantai & pilaster */}
      {Array.from({ length: Math.max(0, Math.floor((h - 30) / 66)) }, (_, i) => (
        <rect key={i} x={x} y={roofY + 20 + i * 66} width={w} height="1.6" fill="#000" opacity="0.07" />
      ))}
      <rect x={x} y={roofY} width="3" height={h} fill="#ffffff" opacity="0.22" />
      <rect x={x + w - 3} y={roofY} width="3" height={h} fill="#000000" opacity="0.08" />

      {/* jendela lantai atas */}
      {windows.map((win, i) => (
        <WindowUnit key={i} x={win.x} y={win.y} lit={win.lit} />
      ))}

      {/* lantai dasar */}
      {shop ? (
        <g>
          {/* papan nama toko */}
          <rect x={x + 10} y={groundTop + 6} width={w - 20} height="26" fill={shop.band} />
          <rect x={x + 13} y={groundTop + 9} width={w - 26} height="20" fill="none" stroke="#d9c08a" strokeWidth="0.8" opacity="0.55" />
          <text
            x={x + w / 2}
            y={groundTop + 23}
            textAnchor="middle"
            fill="#f5ead4"
            fontSize={shop.name.length > 9 ? 9.2 : 10.6}
            letterSpacing={shop.name.length > 9 ? 1.5 : 2.2}
            fontFamily="Georgia, serif"
          >
            {shop.name}
          </text>

          {/* tenda belang */}
          <g>
            {Array.from({ length: 9 }, (_, i) => {
              const sw = (w - 16) / 9
              return (
                <rect
                  key={i}
                  x={x + 8 + i * sw}
                  y={groundTop + 35}
                  width={sw + 0.5}
                  height="17"
                  fill={i % 2 === 0 ? shop.awningA : shop.awningB}
                />
              )
            })}
            <rect x={x + 8} y={groundTop + 52} width={w - 16} height="4" fill="#000" opacity="0.14" />
          </g>

          {/* etalase toko */}
          <rect x={x + 13} y={groundTop + 60} width={w - 60} height="38" fill={CREAM} />
          <rect x={x + 16} y={groundTop + 63} width={w - 66} height="32" fill="#e9b96f" opacity="0.92" />
          <rect x={x + 16} y={groundTop + 63} width={w - 66} height="12" fill="#fff1cf" opacity="0.4" />
          {Array.from({ length: 3 }, (_, i) => (
            <line
              key={i}
              x1={x + 16 + ((i + 1) * (w - 66)) / 4}
              y1={groundTop + 63}
              x2={x + 16 + ((i + 1) * (w - 66)) / 4}
              y2={groundTop + 95}
              stroke={CREAM}
              strokeWidth="2"
            />
          ))}

          {/* pintu toko */}
          <rect x={x + w - 43} y={groundTop + 58} width="32" height="46" fill={CREAM} />
          <rect x={x + w - 40} y={groundTop + 61} width="26" height="43" fill={doorColor} />
          <rect x={x + w - 36} y={groundTop + 65} width="18" height="18" fill="#e9b96f" opacity="0.8" />
          <circle cx={x + w - 18} cy={groundTop + 88} r="1.8" fill="#d9c08a" />
        </g>
      ) : (
        <g>
          {/* jendela lantai dasar */}
          <WindowUnit
            x={doorPos === 'left' ? x + w - 54 : x + 22}
            y={groundTop + 14}
            w={32}
            h={44}
            lit
          />
          {/* pintu */}
          <rect x={doorX - 4} y={groundTop + 6} width={doorW + 8} height="98" fill={CREAM} />
          <rect x={doorX} y={groundTop + 12} width={doorW} height="92" fill={doorColor} />
          <rect x={doorX} y={groundTop + 12} width={doorW} height="14" fill={CREAM} opacity="0.92" />
          <line x1={doorX + 10} y1={groundTop + 12} x2={doorX + 10} y2={groundTop + 26} stroke={doorColor} strokeWidth="1.6" />
          <line x1={doorX + 20} y1={groundTop + 12} x2={doorX + 20} y2={groundTop + 26} stroke={doorColor} strokeWidth="1.6" />
          <rect x={doorX + 5} y={groundTop + 34} width="8" height="28" fill="#000" opacity="0.14" />
          <rect x={doorX + 17} y={groundTop + 34} width="8" height="28" fill="#000" opacity="0.14" />
          <rect x={doorX + 5} y={groundTop + 70} width="20" height="24" fill="#000" opacity="0.12" />
          <circle cx={doorX + 24} cy={groundTop + 62} r="1.9" fill="#d9c08a" />
          <rect x={doorX - 6} y={BASELINE - 2} width={doorW + 12} height="6" fill="#c4b295" />
        </g>
      )}

      {/* pagar basement */}
      <g stroke="#3b342c" strokeWidth="1.3" opacity="0.6" fill="none">
        <line x1={x + 6} y1={BASELINE - 11} x2={x + w - 6} y2={BASELINE - 11} />
        {Array.from({ length: Math.floor((w - 12) / 8) + 1 }, (_, i) => (
          <line key={i} x1={x + 6 + i * 8} y1={BASELINE - 11} x2={x + 6 + i * 8} y2={BASELINE} />
        ))}
      </g>
    </g>
  )
}

function PhoneBox({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="2" rx="54" ry="8" fill="#1d1712" opacity="0.28" />
      <rect x="-46" y="-14" width="92" height="14" fill="#3a2b2c" />
      {/* badan dengan atap kubah */}
      <path d="M -42 -14 V -196 Q -42 -226 0 -226 Q 42 -226 42 -196 V -14 Z" fill="#a52a35" />
      <path d="M 14 -224 Q 42 -220 42 -196 V -14 H 22 V -198 Q 22 -216 14 -224 Z" fill="#65161f" opacity="0.55" />
      <path d="M -40 -194 Q -38 -220 -6 -223" fill="none" stroke="#f2c4b4" strokeWidth="2.4" opacity="0.32" strokeLinecap="round" />
      {/* ornamen mahkota */}
      <path d="M -10 -207 l 3 -7.5 l 3.4 4.4 l 3.6 -6.4 l 3.6 6.4 l 3.4 -4.4 l 3 7.5 z" fill="#d9c08a" />
      <rect x="-9.5" y="-205.4" width="19" height="2" fill="#d9c08a" />
      {/* papan TELEPHONE */}
      <rect x="-34" y="-192" width="68" height="15" rx="1" fill="#f1e3c9" />
      <text
        x="0"
        y="-181"
        textAnchor="middle"
        fill="#3a161b"
        fontSize="7.4"
        fontWeight="700"
        letterSpacing="1.1"
        fontFamily="Georgia, serif"
      >
        TELEPHONE
      </text>
      {/* kaca berjendela */}
      <rect x="-32" y="-172" width="64" height="136" fill="#263440" />
      {Array.from({ length: 3 }, (_, c) =>
        Array.from({ length: 6 }, (_, r) => (
          <rect
            key={`${c}-${r}`}
            x={-30 + c * 21}
            y={-170 + r * 22}
            width="17"
            height="18"
            fill={(c + r) % 3 === 0 ? '#3d5468' : '#2f4355'}
          />
        )),
      )}
      <g fill="#f5e6c8" opacity="0.13">
        <path d="M -30 -170 H -14 L -30 -122 Z" />
        <path d="M 12 -104 H 28 L -4 -36 H -20 Z" />
      </g>
      {/* jeruji jendela */}
      <g stroke="#7e1f28" strokeWidth="2.6" fill="none">
        <line x1="-9.5" y1="-172" x2="-9.5" y2="-36" />
        <line x1="11.5" y1="-172" x2="11.5" y2="-36" />
        {Array.from({ length: 5 }, (_, i) => (
          <line key={i} x1="-32" y1={-148 + i * 22} x2="32" y2={-148 + i * 22} />
        ))}
        <rect x="-32" y="-172" width="64" height="136" strokeWidth="2.8" />
      </g>
      {/* gagang pintu */}
      <rect x="29" y="-112" width="3.6" height="22" rx="1.8" fill="#d9c08a" />
      <rect x="-32" y="-36" width="64" height="22" fill="#7e1f28" opacity="0.55" />
    </g>
  )
}

function PostBox({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="2" rx="36" ry="6" fill="#1d1712" opacity="0.28" />
      <rect x="-29" y="-12" width="58" height="12" fill="#2a2422" />
      <path d="M -25 -12 V -78 Q -25 -100 0 -102 Q 25 -100 25 -78 V -12 Z" fill="#a52a35" />
      <path d="M 8 -101 Q 25 -97 25 -78 V -12 H 12 V -80 Q 12 -94 8 -101 Z" fill="#65161f" opacity="0.5" />
      <rect x="-27" y="-84" width="54" height="6" fill="#7e1f28" />
      <path d="M -27 -84 Q -25 -101 0 -103 Q 25 -101 27 -84 Z" fill="#8e222c" />
      <rect x="-7" y="-109" width="14" height="7" rx="2.5" fill="#7e1f28" />
      {/* slot surat */}
      <rect x="-20" y="-77" width="40" height="6" rx="2.5" fill="#7e1f28" />
      <rect x="-18" y="-72" width="36" height="4.6" rx="2" fill="#1c1614" />
      {/* pelat keterangan */}
      <rect x="-14" y="-58" width="28" height="17" rx="1" fill="#f1e3c9" />
      <rect x="-9" y="-52" width="18" height="1.8" fill="#7a6a58" />
      <rect x="-9" y="-47.6" width="13" height="1.8" fill="#7a6a58" />
      {/* cipher */}
      <path d="M -8 -28 l 2.6 -6.4 l 2.8 3.8 l 3 -5.4 l 3 5.4 l 2.8 -3.8 l 2.6 6.4 z" fill="#d9c08a" />
      <rect x="-25" y="-18" width="50" height="4" fill="#7e1f28" />
    </g>
  )
}

const CLOUDS = [
  { x: -30, y: 120, scale: 1.45, variant: 'a' as const, opacity: 0.8 },
  { x: 610, y: 70, scale: 1.1, variant: 'b' as const, opacity: 0.75 },
  { x: 330, y: 230, scale: 0.72, variant: 'c' as const, opacity: 0.65 },
  { x: -40, y: 300, scale: 0.8, variant: 'b' as const, opacity: 0.55 },
]

export function VintageStreetScene() {
  return (
    <svg
      className="scene-svg vintagestreet"
      viewBox="0 0 1000 1100"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Jalanan klasik London dengan rumah-rumah townhouse, telepon umum merah, kotak pos, dan bus merah"
    >
      <defs>
        <linearGradient id="vs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9c5a6" />
          <stop offset="45%" stopColor="#ead9bd" />
          <stop offset="100%" stopColor="#f5e8cf" />
        </linearGradient>
        <radialGradient id="vs-sun-glow">
          <stop offset="0%" stopColor="#fdf0cf" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#f9e4b8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#f9e4b8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="vs-pave" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e1d1b5" />
          <stop offset="100%" stopColor="#cdbb9f" />
        </linearGradient>
        <linearGradient id="vs-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8a7969" />
          <stop offset="30%" stopColor="#6f6054" />
          <stop offset="100%" stopColor="#4f433a" />
        </linearGradient>
        <linearGradient id="vs-fg-pave" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d6c4a8" />
          <stop offset="100%" stopColor="#b7a489" />
        </linearGradient>
        <linearGradient id="vs-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c231d" stopOpacity="0" />
          <stop offset="100%" stopColor="#2c231d" stopOpacity="0.34" />
        </linearGradient>
        <radialGradient id="vs-lamp-glow">
          <stop offset="0%" stopColor="#ffe3ab" stopOpacity="0.9" />
          <stop offset="40%" stopColor="#ffd590" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ffd590" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* langit */}
      <rect x="-30" y="-30" width="1060" height="700" fill="url(#vs-sky)" />
      <circle cx="792" cy="170" r="200" fill="url(#vs-sun-glow)" />
      <circle cx="792" cy="170" r="46" fill="#fbeecb" opacity="0.95" />

      {/* awan */}
      <g className="parallax" style={{ '--depth': '5px' } as CSSProperties}>
        <g className="scene-rise">
          <CloudLayer clouds={CLOUDS} />
        </g>
      </g>

      {/* burung */}
      <g className="parallax" style={{ '--depth': '4px' } as CSSProperties}>
        <FlyingBirds />
      </g>

      {/* siluet jauh khas London di balik atap */}
      <g className="vs-far">
        <g transform="translate(548 268) scale(0.42)">
          <rect x="0" y="70" width="84" height="300" />
          <rect x="-8" y="140" width="100" height="80" />
          <path d="M 42 4 C 54 36 68 70 100 140 L -16 140 C 16 70 30 36 42 4 Z" />
          <rect x="38" y="-16" width="8" height="26" />
        </g>
        <path d="M 664 470 C 664 438 680 420 696 416 C 712 420 728 438 728 470 Z" />
        <rect x="690" y="398" width="12" height="20" />
        <path d="M 696 384 L 700 400 H 692 Z" />
        <rect x="656" y="462" width="16" height="40" />
        <rect x="720" y="462" width="16" height="40" />
        <rect x="36" y="420" width="7" height="60" />
        <path d="M 39.5 404 L 44 422 H 35 Z" />
      </g>

      {/* ── RUMAH TOWNHOUSE ────────────────────────────────────────────────── */}
      <g className="parallax" style={{ '--depth': '10px' } as CSSProperties}>
        <g className="scene-rise">
          {HOUSES.map((house, i) => (
            <HouseBlock key={house.x} house={house} index={i} />
          ))}
        </g>
      </g>

      {/* trotoar seberang */}
      <rect x="-20" y={BASELINE} width="1040" height="40" fill="url(#vs-pave)" />
      {Array.from({ length: 26 }, (_, i) => (
        <line
          key={i}
          x1={-10 + i * 41}
          y1={BASELINE + 2}
          x2={-22 + i * 41}
          y2={BASELINE + 40}
          stroke="#b3a084"
          strokeWidth="1"
          opacity="0.5"
        />
      ))}
      <rect x="-20" y="793" width="1040" height="8" fill="#c2b093" />
      <rect x="-20" y="800" width="1040" height="2.4" fill="#9c8a70" opacity="0.7" />

      {/* jalan */}
      <rect x="-20" y="802" width="1040" height="134" fill="url(#vs-road)" />
      {/* garis kuning khas London */}
      <rect x="-20" y="816" width="1040" height="3.4" fill="#d3ad57" opacity="0.72" />
      <rect x="-20" y="824" width="1040" height="1.6" fill="#d3ad57" opacity="0.38" />
      {/* tekstur aspal */}
      {[
        [40, 860, 120],
        [300, 878, 80],
        [620, 852, 150],
        [860, 892, 90],
        [150, 912, 110],
        [520, 920, 70],
        [760, 870, 60],
      ].map(([x, y, w], i) => (
        <line key={i} x1={x} y1={y} x2={x + w} y2={y} stroke="#a5937f" strokeWidth="1.6" opacity="0.28" />
      ))}
      <rect x="-20" y="860" width="1040" height="76" fill="url(#vs-fade)" opacity="0.5" />

      {/* ── BUS MERAH ──────────────────────────────────────────────────────── */}
      <g className="parallax" style={{ '--depth': '16px' } as CSSProperties}>
        <AnimatedLondonBus x={0} y={813} scale={1.3} duration={58} delay={-16} />
      </g>

      {/* ── TROTOAR DEPAN ──────────────────────────────────────────────────── */}
      <g className="parallax" style={{ '--depth': '20px' } as CSSProperties}>
        <rect x="-20" y="934" width="1040" height="8" fill="#b09d82" />
        <rect x="-20" y="942" width="1040" height="180" fill="url(#vs-fg-pave)" />
        {Array.from({ length: 20 }, (_, i) => (
          <line
            key={i}
            x1={i * 58 - 10}
            y1="946"
            x2={i * 58 - 34}
            y2="1100"
            stroke="#9f8c70"
            strokeWidth="1.2"
            opacity="0.4"
          />
        ))}
        <line x1="-20" y1="1004" x2="1020" y2="1004" stroke="#9f8c70" strokeWidth="1.4" opacity="0.4" />
      </g>

      {/* ── OBJEK FOREGROUND ───────────────────────────────────────────────── */}
      <g className="parallax" style={{ '--depth': '25px' } as CSSProperties}>
        <g className="scene-rise">
          <PhoneBox x={112} y={1008} />
          <PostBox x={902} y={1010} />
          <VictorianLamp x={806} y={1006} scale={0.76} glowRadius={150} delay={0.4} />
        </g>
      </g>
    </svg>
  )
}
