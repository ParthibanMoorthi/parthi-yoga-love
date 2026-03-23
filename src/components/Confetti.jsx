import { useState, useEffect } from 'react';

const rand = (a, b) => a + Math.random() * (b - a);

const COLORS = [
  '#FF6B81', '#FFD6E0', '#C44569',
  '#ff8fa0', '#ffc0cb', '#fff', '#ff4d6d',
];

export default function Confetti({ active }) {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    if (!active) return;

    const p = Array.from({ length: 80 }, (_, i) => ({
      id:    i,
      x:     rand(0, 100),
      color: COLORS[i % COLORS.length],
      d:     rand(2.5, 5.5) + 's',
      dl:    rand(0, 1.8) + 's',
      w:     rand(6, 14),
      h:     rand(6, 14),
      rot:   rand(-180, 180),
    }));

    setPieces(p);
    const t = setTimeout(() => setPieces([]), 7000);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <>
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left:      p.x + '%',
            top:       '-20px',
            width:     p.w,
            height:    p.h,
            background: p.color,
            '--d':     p.d,
            '--dl':    p.dl,
            transform: `rotate(${p.rot}deg)`,
          }}
        />
      ))}
    </>
  );
}
