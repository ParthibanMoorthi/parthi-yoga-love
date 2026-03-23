import Typewriter from './Typewriter';
import { TYPEWRITER_TEXTS } from '../data/content';

const rand = (a, b) => a + Math.random() * (b - a);
const DOT_COLORS = ['#FFD6E0', '#FF6B81', '#C44569', '#ff8fa0', '#ffc0cb'];
const STAR_COUNT_DESKTOP = 50;
const STAR_COUNT_MOBILE  = 20;

// Pre-generate stable dot positions to avoid re-generating on each render
const makeStars = (count) =>
  Array.from({ length: count }, (_, i) => ({
    id:    i,
    w:     3 + Math.random() * 4,
    left:  Math.random() * 100,
    top:   Math.random() * 100,
    d:     (3 + Math.random() * 5).toFixed(2) + 's',
    dl:    (Math.random() * 6).toFixed(2) + 's',
    op:    (0.15 + Math.random() * 0.25).toFixed(2),
    color: DOT_COLORS[i % DOT_COLORS.length],
  }));

const DESKTOP_STARS = makeStars(STAR_COUNT_DESKTOP);
const MOBILE_STARS  = makeStars(STAR_COUNT_MOBILE);

export default function Hero({ isMobile, onInteract, scrollTo }) {
  const stars = isMobile ? MOBILE_STARS : DESKTOP_STARS;

  return (
    <div
      id="hero"
      onClick={onInteract}
      onTouchEnd={onInteract}
      style={{
        position:       'relative',
        overflow:       'hidden',
        display:        'flex',
        flexDirection:  'column',
        alignItems:     'center',
        justifyContent: 'center',
        textAlign:      'center',
        minHeight:      '100dvh',
        padding:        isMobile ? '110px 24px 70px' : '0 24px',
        background:     'linear-gradient(160deg, #FFF5F7 0%, #FFE0EA 40%, #FFF0F4 75%, #FFF5F7 100%)',
      }}
    >
      {/* Decorative twinkle dots */}
      {stars.map((s) => (
        <div
          key={s.id}
          className="star-t"
          style={{
            position:     'absolute',
            width:        s.w,
            height:       s.w,
            borderRadius: '50%',
            background:   s.color,
            left:         s.left + '%',
            top:          s.top + '%',
            '--d':        s.d,
            '--dl':       s.dl,
            opacity:      s.op,
          }}
        />
      ))}

      {/* Spinning ring */}
      <div
        className="spin-slow"
        style={{
          position:     'absolute',
          width:        isMobile ? 300 : 560,
          height:       isMobile ? 300 : 560,
          borderRadius: '50%',
          border:       '1.5px solid rgba(255,107,129,.12)',
          pointerEvents:'none',
        }}
      />
      {/* Counter-spin ring */}
      <div
        style={{
          position:     'absolute',
          width:        isMobile ? 200 : 380,
          height:       isMobile ? 200 : 380,
          borderRadius: '50%',
          border:       '1px dashed rgba(196,69,105,.1)',
          pointerEvents:'none',
          animation:    'spinSlow 20s linear infinite reverse',
        }}
      />

      {/* Glow blob */}
      <div
        style={{
          position:     'absolute',
          width:        isMobile ? 280 : 480,
          height:       isMobile ? 280 : 480,
          borderRadius: '50%',
          background:   'radial-gradient(circle, rgba(255,107,129,.14) 0%, rgba(255,214,224,.08) 50%, transparent 70%)',
          pointerEvents:'none',
        }}
      />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Badge */}
        <div className="year-badge" style={{ marginBottom: 24 }}>
          <span>♥</span> 6 Years of Love <span>♥</span>
        </div>

        {/* Heart */}
        <div
          className="heartbeat-anim"
          style={{ fontSize: isMobile ? 64 : 84, marginBottom: 16, display: 'inline-block' }}
        >
          💖
        </div>

        {/* Names */}
        <h1
          className="font-display"
          style={{
            fontSize:    'clamp(38px,10vw,90px)',
            fontWeight:  700,
            lineHeight:  1.1,
            color:       'var(--text)',
            fontStyle:   'italic',
            marginBottom: 8,
          }}
        >
          Parthi &amp; Yoga
        </h1>

        {/* Shimmer subtitle */}
        <p
          className="font-display"
          style={{ fontSize: 'clamp(16px,3.5vw,26px)', fontWeight: 400, color: 'var(--text2)', marginBottom: 12 }}
        >
          <span className="shimmer-text">a love story six years in the making</span>
        </p>

        {/* Typewriter */}
        <div style={{ marginBottom: 28 }}>
          <Typewriter texts={TYPEWRITER_TEXTS} />
        </div>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            className="glow-btn"
            onClick={(e) => { e.stopPropagation(); scrollTo('story'); }}
            style={{
              background:    'linear-gradient(135deg,var(--primary),var(--accent))',
              border:        'none',
              borderRadius:  50,
              padding:       '14px 42px',
              color:         '#fff',
              fontFamily:    "'Josefin Sans', sans-serif",
              fontSize:      13,
              fontWeight:    700,
              letterSpacing: 2.5,
              cursor:        'pointer',
              textTransform: 'uppercase',
            }}
          >
            Begin Our Story ♥
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); scrollTo('letter'); }}
            style={{
              background:    'transparent',
              border:        '2px solid var(--primary)',
              borderRadius:  50,
              padding:       '13px 36px',
              color:         'var(--accent)',
              fontFamily:    "'Josefin Sans', sans-serif",
              fontSize:      13,
              fontWeight:    600,
              letterSpacing: 2,
              cursor:        'pointer',
              textTransform: 'uppercase',
              transition:    'all .3s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,107,129,.08)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            Read My Letter 💌
          </button>
        </div>

        <p
          className="pulse-anim"
          style={{ fontSize: 10, letterSpacing: 4, color: 'var(--primary)', textTransform: 'uppercase', marginTop: 40 }}
        >
          ♥ tap anywhere for a little magic ♥
        </p>
      </div>
    </div>
  );
}
