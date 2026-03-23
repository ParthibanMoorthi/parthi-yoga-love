import { useState, useEffect } from 'react';
import { COUNTDOWN_DATES } from '../data/content';

function CountdownItem({ target, label, emoji }) {
  const [t, setT] = useState({});

  useEffect(() => {
    const calc = () => {
      const now = Date.now();
      let end   = new Date(target).getTime();
      if (end < now) {
        const d = new Date(target);
        d.setFullYear(new Date().getFullYear() + 1);
        end = d.getTime();
      }
      const diff = Math.max(0, end - now);
      setT({
        d: Math.floor(diff / 864e5),
        h: Math.floor((diff % 864e5) / 36e5),
        m: Math.floor((diff % 36e5) / 6e4),
        s: Math.floor((diff % 6e4) / 1e3),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [target]);

  const box = (val, lbl) => (
    <div style={{ textAlign: 'center', flex: 1 }}>
      <div
        className="border-pulse"
        style={{
          background:    'rgba(255,255,255,.9)',
          border:        '2px solid',
          borderRadius:  16,
          padding:       'clamp(12px,3vw,18px) 8px',
          boxShadow:     '0 4px 20px rgba(196,69,105,.1)',
        }}
      >
        <div
          className="font-display"
          style={{ fontSize: 'clamp(26px,6vw,50px)', fontWeight: 700, color: 'var(--accent)' }}
        >
          {String(val ?? 0).padStart(2, '0')}
        </div>
      </div>
      <div
        className="font-body"
        style={{ fontSize: 9, letterSpacing: 3, color: 'var(--primary)', textTransform: 'uppercase', marginTop: 8 }}
      >
        {lbl}
      </div>
    </div>
  );

  return (
    <div style={{ textAlign: 'center' }}>
      <p
        className="font-script"
        style={{ fontSize: 'clamp(18px,4vw,24px)', color: 'var(--accent)', marginBottom: 16 }}
      >
        {emoji} {label}
      </p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        {box(t.d, 'Days')}
        {box(t.h, 'Hrs')}
        {box(t.m, 'Min')}
        {box(t.s, 'Sec')}
      </div>
    </div>
  );
}

export default function Countdown() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
      {COUNTDOWN_DATES.map((item, i) => (
        <div key={i}>
          <CountdownItem {...item} />
          {i < COUNTDOWN_DATES.length - 1 && (
            <div className="rose-divider" style={{ marginTop: 56 }} />
          )}
        </div>
      ))}
    </div>
  );
}
