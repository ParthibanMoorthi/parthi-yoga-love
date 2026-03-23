import { useInView } from '../hooks/useInView';

/* ── Fade-in section wrapper ── */
export function Section({ id, children, maxW = 'max-w-4xl', bg = 'var(--bg)' }) {
  const [ref, vis] = useInView(0.05);

  return (
    <section
      ref={ref}
      id={id}
      style={{
        background:  bg,
        transition:  'opacity 1s ease, transform 1s ease',
        opacity:     vis ? 1 : 0,
        transform:   vis ? 'translateY(0)' : 'translateY(40px)',
      }}
    >
      <div
        style={{
          maxWidth: maxW === 'max-w-5xl' ? 1024 : 896,
          margin:   '0 auto',
          padding:  'clamp(64px,8vw,96px) 20px',
        }}
      >
        {children}
      </div>
    </section>
  );
}

/* ── Section heading ── */
export function Heading({ title, sub }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 48 }}>
      {sub && (
        <p
          className="font-script"
          style={{ fontSize: 'clamp(20px,5vw,28px)', color: 'var(--accent)', marginBottom: 4 }}
        >
          {sub}
        </p>
      )}
      <h2
        className="font-display"
        style={{
          fontSize:   'clamp(26px,6vw,50px)',
          fontWeight: 700,
          color:      'var(--text)',
          lineHeight: 1.2,
        }}
      >
        {title}
      </h2>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginTop: 16 }}>
        <div style={{ width: 48, height: 1.5, background: 'linear-gradient(90deg,transparent,var(--primary))' }} />
        <span style={{ color: 'var(--primary)', fontSize: 20 }}>♥</span>
        <div style={{ width: 48, height: 1.5, background: 'linear-gradient(90deg,var(--primary),transparent)' }} />
      </div>
    </div>
  );
}
