'use client'

// Predefined leaf data to avoid SSR hydration mismatch
const LEAVES = [
  { id: 0, top: 8,  size: 10, delay: 0,    duration: 28, color: '#9CB080' },
  { id: 1, top: 22, size: 8,  delay: 4,    duration: 32, color: '#618764' },
  { id: 2, top: 45, size: 12, delay: 8,    duration: 25, color: '#9CB080' },
  { id: 3, top: 65, size: 9,  delay: 12,   duration: 30, color: '#618764' },
  { id: 4, top: 82, size: 11, delay: 2,    duration: 27, color: '#2B5748' },
  { id: 5, top: 15, size: 8,  delay: 16,   duration: 35, color: '#9CB080' },
  { id: 6, top: 38, size: 10, delay: 6,    duration: 29, color: '#618764' },
  { id: 7, top: 72, size: 9,  delay: 20,   duration: 26, color: '#9CB080' },
  { id: 8, top: 55, size: 11, delay: 10,   duration: 33, color: '#2B5748' },
  { id: 9, top: 30, size: 8,  delay: 14,   duration: 31, color: '#618764' },
  { id: 10, top: 90, size: 10, delay: 18,  duration: 28, color: '#9CB080' },
  { id: 11, top: 5,  size: 9,  delay: 22,  duration: 24, color: '#618764' },
  { id: 12, top: 50, size: 12, delay: 7,   duration: 36, color: '#2B5748' },
  { id: 13, top: 78, size: 8,  delay: 3,   duration: 30, color: '#9CB080' },
  { id: 14, top: 25, size: 10, delay: 25,  duration: 27, color: '#618764' },
  { id: 15, top: 60, size: 9,  delay: 11,  duration: 32, color: '#9CB080' },
]

// Simple leaf SVG path
function LeafSVG({ size, color }: { size: number; color: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block' }}
    >
      <path
        d="M12 2C12 2 3 7 3 15C3 19.42 7.03 22 12 22C16.97 22 21 19.42 21 15C21 7 12 2 12 2Z"
        fill={color}
        opacity="0.75"
      />
      <path
        d="M12 22C12 22 12 16 9 13M12 22C12 22 12 16 15 13"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.5"
      />
      <line
        x1="12" y1="22" x2="12" y2="14"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  )
}

export function LeafCanvas() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {LEAVES.map((leaf) => (
        <div
          key={leaf.id}
          className="leaf"
          style={{
            top: `${leaf.top}%`,
            animationDuration: `${leaf.duration}s`,
            animationDelay: `${leaf.delay}s`,
            opacity: 0,
          }}
        >
          <LeafSVG size={leaf.size} color={leaf.color} />
        </div>
      ))}
    </div>
  )
}
