import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { PHOTOS } from '../data/content';

function MoodCard({ emoji, caption, note, tilt, delay }) {
  const [ref, vis] = useInView(0.08);
  const [hov, setHov] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onTouchStart={() => setHov(true)}
      onTouchEnd={() => setTimeout(() => setHov(false), 500)}
      style={{
        opacity:              vis ? 1 : 0,
        transform:            vis
          ? hov
            ? 'scale(1.06) rotate(0deg)'
            : `scale(1) rotate(${tilt}deg)`
          : 'translateY(20px)',
        transitionProperty:   'opacity,transform,box-shadow',
        transitionDuration:   '.5s',
        transitionDelay:      vis ? delay + 'ms' : '0ms',
        transitionTimingFunction: hov ? 'cubic-bezier(.34,1.56,.64,1)' : 'ease',
        cursor:               'pointer',
      }}
    >
      <div
        className="card overflow-hidden"
        style={{
          borderRadius: 18,
          boxShadow:    hov
            ? '0 16px 40px rgba(196,69,105,.18)'
            : '0 4px 20px rgba(196,69,105,.07)',
          transition:   'box-shadow .35s ease',
          overflow:     'hidden',
        }}
      >
        {/* Emoji / placeholder image */}
        <div
          style={{
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            height:         150,
            fontSize:       60,
            background:     'linear-gradient(135deg,rgba(255,107,129,.08),rgba(255,214,224,.3))',
            borderBottom:   '1.5px solid rgba(255,107,129,.12)',
          }}
        >
          {emoji}
        </div>

        <div style={{ padding: '14px 16px' }}>
          <p
            className="font-display"
            style={{ color: 'var(--accent)', fontSize: 14, fontStyle: 'italic', marginBottom: 4 }}
          >
            {caption}
          </p>
          <p
            className="font-body"
            style={{
              color:        'var(--text2)',
              fontSize:     12,
              lineHeight:   1.6,
              maxHeight:    hov ? 80 : 0,
              overflow:     'hidden',
              transition:   'max-height .4s ease',
            }}
          >
            {note}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <>
      <div
        style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(2,1fr)',
          gap:                 16,
        }}
        className="sm-grid-3"
      >
        {PHOTOS.map((p, i) => (
          <MoodCard key={i} {...p} />
        ))}
      </div>
      <p
        className="font-script"
        style={{ textAlign: 'center', marginTop: 20, color: 'var(--primary)', fontSize: 14, opacity: .7 }}
      >
        (hover to reveal a memory · swap emojis for real photos 📸)
      </p>
    </>
  );
}
