import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { REASONS } from '../data/content';

function FlipCard({ icon, title, back, delay }) {
  const [flipped, setFlipped] = useState(false);
  const [ref, vis]            = useInView(0.08);

  return (
    <div
      ref={ref}
      onClick={() => setFlipped((f) => !f)}
      style={{
        perspective:              1000,
        cursor:                   'pointer',
        minHeight:                160,
        opacity:                  vis ? 1 : 0,
        transform:                vis ? 'translateY(0)' : 'translateY(40px)',
        transition:               `opacity .6s ${delay}ms, transform .6s ${delay}ms`,
        WebkitTapHighlightColor: 'transparent',
      }}
    >
      <div
        className="flip-inner"
        style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0)' }}
      >
        {/* Front face */}
        <div
          className="flip-face card"
          style={{
            display:        'flex',
            flexDirection:  'column',
            alignItems:     'center',
            justifyContent: 'center',
            gap:            8,
            borderRadius:   18,
            padding:        12,
          }}
        >
          <span style={{ fontSize: 32 }}>{icon}</span>
          <span
            className="font-display"
            style={{ color: 'var(--text)', fontSize: 15, textAlign: 'center', lineHeight: 1.3 }}
          >
            {title}
          </span>
          <span
            className="font-body"
            style={{ fontSize: 8, letterSpacing: 2, color: 'var(--primary)', textTransform: 'uppercase' }}
          >
            tap to reveal ♥
          </span>
        </div>

        {/* Back face */}
        <div
          className="flip-face"
          style={{
            transform:      'rotateY(180deg)',
            background:     'linear-gradient(135deg,var(--primary),var(--accent))',
            borderRadius:   16,
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            padding:        14,
            boxShadow:      '0 8px 30px rgba(196,69,105,.3)',
          }}
        >
          <p
            className="font-script"
            style={{ color: '#fff', fontSize: 16, textAlign: 'center', lineHeight: 1.6 }}
          >
            {back}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoveCards() {
  return (
    <div
      style={{
        display:             'grid',
        gridTemplateColumns: 'repeat(2,1fr)',
        gap:                 12,
      }}
      className="sm-grid-4"
    >
      {REASONS.map((r, i) => (
        <FlipCard key={i} {...r} />
      ))}
    </div>
  );
}
