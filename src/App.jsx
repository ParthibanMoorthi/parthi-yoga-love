import { useState, useEffect, useRef, useCallback } from 'react';

// Components
import ScrollBar   from './components/ScrollBar';
import Navbar      from './components/Navbar';
import Hero        from './components/Hero';
import Timeline    from './components/Timeline';
import LoveStats   from './components/LoveStats';
import LoveCards   from './components/LoveCard';
import Gallery     from './components/Gallery';
import Quiz        from './components/Quiz';
import Messages    from './components/Messages';
import LoveLetter  from './components/LoveLetter';
import Countdown   from './components/Countdown';
import FinalNote   from './components/FinalNote';
import Burst       from './components/Burst';

// Hooks
import { useMobile } from './hooks/useInView';

// Section + Heading helpers
import { Section, Heading } from './components/Section';

/* ── helpers ── */
const rand = (a, b) => a + Math.random() * (b - a);
const PETAL_SYMBOLS = ['♥', '✿', '❀', '♡', '✦', '·'];
const PETAL_COLORS  = ['#FF6B81', '#C44569', '#FFD6E0', '#ff8fa0', '#ffc0cb'];

export default function App() {
  const isMobile = useMobile();

  /* ── state ── */
  const [bursts,    setBursts]    = useState([]);
  const [burstId,   setBurstId]   = useState(0);
  const [trails,    setTrails]    = useState([]);
  const [trailId,   setTrailId]   = useState(0);
  const [petals,    setPetals]    = useState([]);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [playing,   setPlaying]   = useState(false);

  const audioRef = useRef(null);

  /* ── floating petals ── */
  useEffect(() => {
    const create = () => {
      const id = Math.random();
      setPetals((p) => [
        ...p,
        {
          id,
          left:  rand(0, 100) + '%',
          sym:   PETAL_SYMBOLS[Math.floor(rand(0, PETAL_SYMBOLS.length))],
          col:   PETAL_COLORS[Math.floor(rand(0, PETAL_COLORS.length))],
          d:     rand(10, 18) + 's',
          dl:    rand(0, 5) + 's',
          size:  rand(10, 22),
          r:     rand(-35, 35) + 'deg',
          op:    rand(0.12, 0.35),
        },
      ]);
      setTimeout(() => setPetals((p) => p.filter((h) => h.id !== id)), 20000);
    };
    create();
    const iv = setInterval(create, isMobile ? 1800 : 1100);
    return () => clearInterval(iv);
  }, [isMobile]);

  /* ── desktop cursor trail ── */
  useEffect(() => {
    if (isMobile) return;
    let tid = trailId;
    const h = (e) => {
      const id   = tid++;
      setTrailId(tid);
      const item = { id, x: e.clientX, y: e.clientY };
      setTrails((p) => [...p.slice(-14), item]);
      setTimeout(() => setTrails((p) => p.filter((t) => t.id !== item.id)), 800);
    };
    window.addEventListener('mousemove', h);
    return () => window.removeEventListener('mousemove', h);
  }, [isMobile]);  // eslint-disable-line

  /* ── tap / click burst ── */
  const handleInteract = useCallback(
    (e) => {
      const src = e.touches?.[0] || e;
      const id  = burstId;
      setBurstId((p) => p + 1);
      setBursts((p) => [...p, { id, x: src.clientX, y: src.clientY }]);
    },
    [burstId]
  );

  const removeBurst = useCallback(
    (id) => setBursts((p) => p.filter((b) => b.id !== id)),
    []
  );

  /* ── scroll helper ── */
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  /* ── music toggle ── */
  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setPlaying(true);
    }
  };

  /* ── render ── */
  return (
    <>
      {/* Scroll progress bar */}
      <ScrollBar />

      {/* Floating petals */}
      {petals.map((p) => (
        <div
          key={p.id}
          className="petal"
          style={{
            left:     p.left,
            bottom:   0,
            fontSize: p.size,
            color:    p.col,
            '--d':    p.d,
            '--dl':   p.dl,
            '--r':    p.r,
            opacity:  p.op,
          }}
        >
          {p.sym}
        </div>
      ))}

      {/* Desktop cursor heart trail */}
      {!isMobile &&
        trails.map((t) => (
          <div
            key={t.id}
            className="c-trail"
            style={{ left: t.x, top: t.y }}
          >
            ♥
          </div>
        ))}

      {/* Click / tap burst effects */}
      {bursts.map((b) => (
        <Burst key={b.id} x={b.x} y={b.y} id={b.id} onDone={removeBurst} />
      ))}

      {/* Background audio */}
      <audio ref={audioRef} loop>
        <source
          src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
          type="audio/mpeg"
        />
      </audio>

      {/* Navigation */}
      <Navbar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        playing={playing}
        toggleMusic={toggleMusic}
        scrollTo={scrollTo}
        isMobile={isMobile}
      />

      {/* ══ HERO ══════════════════════════════════════════════ */}
      <Hero
        isMobile={isMobile}
        onInteract={handleInteract}
        scrollTo={scrollTo}
      />

      {/* ══ OUR STORY ═════════════════════════════════════════ */}
      <div className="rose-divider" />
      <Section id="story" bg="var(--bg)">
        <Heading title="Our Story" sub="six years, chapter by chapter" />
        <Timeline isMobile={isMobile} />
      </Section>

      {/* ══ 6 YEAR STATS ══════════════════════════════════════ */}
      <div className="rose-divider" />
      <Section id="stats" bg="var(--bg2)">
        <Heading title="6 Years in Numbers" sub="counting every moment" />
        <LoveStats />

        {/* Highlight quote card */}
        <div
          className="card"
          style={{
            marginTop:    40,
            borderRadius: 20,
            padding:      'clamp(24px,5vw,36px)',
            textAlign:    'center',
            boxShadow:    '0 8px 32px rgba(196,69,105,.1)',
          }}
        >
          <p
            className="font-script"
            style={{ fontSize: 'clamp(18px,4vw,26px)', color: 'var(--accent)', marginBottom: 12 }}
          >
            "Six years ago, everything changed."
          </p>
          <p
            className="font-body"
            style={{
              fontSize:  14,
              lineHeight: 1.8,
              color:      'var(--text2)',
              maxWidth:   480,
              margin:     '0 auto',
            }}
          >
            From the very first moment, something was different. Six years of mornings, evenings,
            laughter, tears, growth and grace — and Parthi would choose Yoga in every single one of them.
          </p>
        </div>
      </Section>

      {/* ══ REASONS I LOVE YOU ════════════════════════════════ */}
      <div className="rose-divider" />
      <Section id="love" bg="var(--bg)" maxW="max-w-5xl">
        <Heading title="Why I Love You, Yoga" sub="tap each card to discover" />
        <LoveCards />
      </Section>

      {/* ══ GALLERY ═══════════════════════════════════════════ */}
      <div className="rose-divider" />
      <Section id="gallery" bg="var(--bg2)" maxW="max-w-5xl">
        <Heading title="Our Moments" sub="hover each card to remember" />
        <Gallery />
      </Section>

      {/* ══ QUIZ ══════════════════════════════════════════════ */}
      <div className="rose-divider" />
      <Section id="quiz" bg="var(--bg)">
        <Heading title="The Parthi & Yoga Quiz" sub="how well do you know our story?" />
        <Quiz />
      </Section>

      {/* ══ MESSAGES FROM THE HEART ═══════════════════════════ */}
      <div className="rose-divider" />
      <Section id="message" bg="var(--bg2)">
        <Heading title="Words From My Heart" sub="for Yoga, always" />
        <Messages />
      </Section>

      {/* ══ LOVE LETTER ═══════════════════════════════════════ */}
      <div className="rose-divider" />
      <Section id="letter" bg="var(--bg)">
        <Heading title="A Letter Just For Yoga" sub="open when you need to feel loved" />
        <LoveLetter />
      </Section>

      {/* ══ SPECIAL DATES / COUNTDOWN ═════════════════════════ */}
      <div className="rose-divider" />
      <Section id="dates" bg="var(--bg2)">
        <Heading title="Our Special Dates" sub="every milestone matters" />
        <Countdown />
      </Section>

      {/* ══ FINAL NOTE ════════════════════════════════════════ */}
      <div className="rose-divider" />
      <FinalNote isMobile={isMobile} onInteract={handleInteract} />

      {/* ══ FOOTER ════════════════════════════════════════════ */}
      <footer
        style={{
          textAlign:   'center',
          padding:     isMobile ? '20px 18px' : '26px 24px',
          borderTop:   '1.5px solid rgba(255,107,129,.2)',
          background:  'var(--bg)',
        }}
      >
        <p
          className="font-script"
          style={{ fontSize: isMobile ? 15 : 18, color: 'var(--primary)', opacity: 0.75 }}
        >
          Made with love by Parthi, for Yoga ♥ · 6 Years &amp; Counting
        </p>
      </footer>
    </>
  );
}
