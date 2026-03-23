import { useInView } from '../hooks/useInView';
import { useMobile } from '../hooks/useInView';
import { TIMELINE } from '../data/content';

function TimelineItem({ icon, date, title, desc, index }) {
  const [ref, vis] = useInView(0.1);
  const isMobile   = useMobile();
  const isLeft     = index % 2 === 0;

  return (
    <div
      ref={ref}
      style={{
        display:        'flex',
        justifyContent: isMobile ? 'flex-start' : (isLeft ? 'flex-start' : 'flex-end'),
        paddingLeft:    isMobile ? 36 : (isLeft ? 0 : 32),
        paddingRight:   isMobile ? 0 : (isLeft ? 32 : 0),
        marginBottom:   32,
        position:       'relative',
        opacity:        vis ? 1 : 0,
        transform:      vis ? 'translateX(0)' : `translateX(${isLeft ? -32 : 32}px)`,
        transition:     'all .75s ease',
      }}
    >
      {/* Dot */}
      <div
        style={{
          position:     'absolute',
          left:         isMobile ? 2 : 'calc(50% - 7px)',
          top:          26,
          width:        14,
          height:       14,
          borderRadius: '50%',
          background:   'linear-gradient(135deg,var(--primary),var(--accent))',
          boxShadow:    '0 0 14px rgba(255,107,129,.5)',
          zIndex:       2,
        }}
      />

      {/* Card */}
      <div
        className="card card-hover"
        style={{ maxWidth: isMobile ? '100%' : 360, padding: isMobile ? '18px 20px' : '22px 26px' }}
      >
        <div style={{ fontSize: 30, marginBottom: 8 }}>{icon}</div>
        <div className="font-script" style={{ color: 'var(--primary)', fontSize: 15, marginBottom: 4 }}>{date}</div>
        <div className="font-display" style={{ color: 'var(--text)', fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{title}</div>
        <div className="font-body" style={{ color: 'var(--text2)', fontSize: 14, lineHeight: 1.7 }}>{desc}</div>
      </div>
    </div>
  );
}

export default function Timeline({ isMobile }) {
  return (
    <div style={{ position: 'relative' }}>
      {/* Spine line */}
      <div
        style={{
          position:   'absolute',
          left:       isMobile ? 6 : '50%',
          top:        0,
          bottom:     0,
          width:      1.5,
          background: 'linear-gradient(to bottom,transparent,var(--primary),var(--accent),transparent)',
          transform:  isMobile ? 'none' : 'translateX(-50%)',
        }}
      />
      {TIMELINE.map((item, i) => (
        <TimelineItem key={i} {...item} index={i} />
      ))}
    </div>
  );
}
