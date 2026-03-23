import { useEffect } from 'react';

const COLORS = [
  '#FF6B81', '#C44569', '#FFD6E0',
  '#ff8fa0', '#ff4d6d', '#ffffff', '#ffc0cb',
];

export default function Burst({ x, y, id, onDone }) {
  useEffect(() => {
    const t = setTimeout(() => onDone(id), 1000);
    return () => clearTimeout(t);
  }, [id, onDone]);

  return (
    <div
      style={{
        position:      'fixed',
        left:          x,
        top:           y,
        pointerEvents: 'none',
        zIndex:        9999,
      }}
    >
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div
          key={i}
          style={{
            position:     'absolute',
            width:        8,
            height:       8,
            borderRadius: '50%',
            background:   COLORS[i % COLORS.length],
            animation:    `burst${i} 1s ease-out forwards`,
          }}
        />
      ))}
    </div>
  );
}
