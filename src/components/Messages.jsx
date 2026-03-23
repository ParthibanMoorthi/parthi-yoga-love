import { useInView } from '../hooks/useInView';
import { MESSAGES } from '../data/content';

function MessageCard({ quote, text, index }) {
  const [ref, vis] = useInView(0.1);

  return (
    <div
      ref={ref}
      className="card"
      style={{
        display:    'flex',
        gap:        'clamp(14px,3vw,22px)',
        alignItems: 'flex-start',
        borderRadius: 18,
        padding:    'clamp(20px,4vw,28px)',
        boxShadow:  '0 4px 24px rgba(196,69,105,.08)',
        opacity:    vis ? 1 : 0,
        transform:  vis ? 'translateX(0)' : 'translateX(-28px)',
        transition: `all .8s ${index * 140}ms ease`,
      }}
    >
      {/* Coloured left bar */}
      <div className="quote-bar" />

      <div>
        <blockquote
          className="font-display"
          style={{
            fontStyle:    'italic',
            fontSize:     'clamp(14px,3.2vw,20px)',
            color:        'var(--accent)',
            lineHeight:   1.45,
            marginBottom: 10,
          }}
        >
          "{quote}"
        </blockquote>
        <p
          className="font-body"
          style={{ color: 'var(--text2)', fontSize: 14, lineHeight: 1.85, fontWeight: 300 }}
        >
          {text}
        </p>
      </div>
    </div>
  );
}

export default function Messages() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {MESSAGES.map((m, i) => (
        <MessageCard key={i} {...m} index={i} />
      ))}
    </div>
  );
}
