import { useInView } from '../hooks/useInView';

const rand      = (a, b) => a + Math.random() * (b - a);
const DOT_COLS  = ['#FFD6E0', '#FF6B81', '#C44569', '#ff8fa0', '#ffc0cb'];

const DESKTOP_DOTS = Array.from({ length: 35 }, (_, i) => ({
  id:    i,
  w:     4 + Math.random() * 5,
  left:  Math.random() * 100,
  top:   Math.random() * 100,
  d:     (3 + Math.random() * 5).toFixed(2) + 's',
  dl:    (Math.random() * 5).toFixed(2) + 's',
  op:    (0.1 + Math.random() * 0.2).toFixed(2),
  color: DOT_COLS[i % DOT_COLS.length],
}));

const MOBILE_DOTS = DESKTOP_DOTS.slice(0, 15);

export default function FinalNote({ isMobile, onInteract }) {
  const [ref, vis] = useInView(0.08);
  const dots = isMobile ? MOBILE_DOTS : DESKTOP_DOTS;

  return (
    <section
      onClick={onInteract}
      onTouchEnd={onInteract}
      style={{
        position:       'relative',
        overflow:       'hidden',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        textAlign:      'center',
        minHeight:      isMobile ? 'auto' : '75vh',
        padding:        isMobile ? '72px 22px' : '100px 24px',
        background:     'linear-gradient(160deg,#FFE8EE 0%,#FFF0F4 50%,#FFD6E0 100%)',
        cursor:         'default',
      }}
    >
      {/* Background twinkle dots */}
      {dots.map((d) => (
        <div
          key={d.id}
          className="star-t"
          style={{
            position:     'absolute',
            width:        d.w,
            height:       d.w,
            borderRadius: '50%',
            background:   d.color,
            left:         d.left + '%',
            top:          d.top + '%',
            '--d':        d.d,
            '--dl':       d.dl,
            opacity:      d.op,
          }}
        />
      ))}

      {/* Content */}
      <div
        ref={ref}
        style={{
          position:   'relative',
          zIndex:     10,
          maxWidth:   680,
          opacity:    vis ? 1 : 0,
          transform:  vis ? 'translateY(0)' : 'translateY(40px)',
          transition: 'all 1s ease',
        }}
      >
        {/* Floating heart */}
        <div
          className="float-anim"
          style={{ display: 'inline-block', fontSize: isMobile ? 52 : 70, marginBottom: 24 }}
        >
          💖
        </div>

        {/* Badge */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
          <div className="year-badge">
            <span>♥</span> Parthi &amp; Yoga — 6 Years <span>♥</span>
          </div>
        </div>

        {/* Heading */}
        <h2
          className="font-display"
          style={{
            fontStyle:    'italic',
            fontSize:     'clamp(22px,6.5vw,52px)',
            color:        'var(--text)',
            lineHeight:   1.3,
            marginBottom: 24,
          }}
        >
          No matter where life takes us,<br />
          <span style={{ color: 'var(--accent)' }}>this is my promise to you…</span>
        </h2>

        {/* Vows */}
        <p
          className="font-script"
          style={{
            fontSize:     'clamp(16px,4vw,23px)',
            color:        'var(--text2)',
            lineHeight:   2,
            marginBottom: 36,
          }}
        >
          I will love you in every version of myself.<br />
          I will choose you, Yoga — every single day.<br />
          I will be your shelter, your laughter, your home.<br />
          Six years was just the beginning. You are my forever.
        </p>

        {/* Signature */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, marginBottom: 24 }}>
          <div style={{ width: 40, height: 1.5, background: 'linear-gradient(90deg,transparent,var(--primary))' }} />
          <span className="font-script" style={{ fontSize: 30, color: 'var(--accent)' }}>
            Parthi ♥ Yoga
          </span>
          <div style={{ width: 40, height: 1.5, background: 'linear-gradient(90deg,var(--primary),transparent)' }} />
        </div>

        {/* Pulsing hearts */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
          {[1.4, 1.9, 1.4].map((dur, i) => (
            <span
              key={i}
              style={{
                fontSize:  i === 1 ? (isMobile ? 36 : 50) : (isMobile ? 22 : 30),
                color:     'var(--primary)',
                animation: `pulse ${dur}s ease-in-out ${i * 0.2}s infinite`,
                display:   'inline-block',
              }}
            >
              ♥
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
