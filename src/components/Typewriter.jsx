import { useState, useEffect } from 'react';

export default function Typewriter({ texts, speed = 70, pause = 2200 }) {
  const [display, setDisplay] = useState('');
  const [idx, setIdx]         = useState(0);
  const [phase, setPhase]     = useState('type');

  useEffect(() => {
    const cur = texts[idx];

    if (phase === 'type') {
      if (display.length < cur.length) {
        const t = setTimeout(
          () => setDisplay(cur.slice(0, display.length + 1)),
          speed
        );
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setPhase('erase'), pause);
        return () => clearTimeout(t);
      }
    } else {
      if (display.length > 0) {
        const t = setTimeout(
          () => setDisplay((d) => d.slice(0, -1)),
          speed / 2
        );
        return () => clearTimeout(t);
      } else {
        setIdx((i) => (i + 1) % texts.length);
        setPhase('type');
      }
    }
  }, [display, phase, idx, texts, speed, pause]);

  return (
    <span
      className="type-cursor font-script"
      style={{ color: 'var(--accent)', fontSize: 'clamp(20px,5vw,30px)' }}
    >
      {display}
    </span>
  );
}
