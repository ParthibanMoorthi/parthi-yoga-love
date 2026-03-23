import { NAV_LINKS, MOBILE_MENU_LINKS } from '../data/content';

/* ── Mobile full-screen overlay ── */
function MobileMenu({ open, onClose, onNav }) {
  if (!open) return null;
  return (
    <div className="menu-overlay">
      <button
        onClick={onClose}
        style={{
          position:   'absolute',
          top:        20,
          right:      22,
          background: 'none',
          border:     'none',
          color:      'var(--accent)',
          fontSize:   28,
          cursor:     'pointer',
        }}
      >
        ✕
      </button>

      <div className="font-script" style={{ fontSize: 32, color: 'var(--accent)' }}>
        Parthi ♥ Yoga
      </div>

      {MOBILE_MENU_LINKS.map(([id, label]) => (
        <button
          key={id}
          onClick={() => { onNav(id); onClose(); }}
          style={{
            background:    'none',
            border:        'none',
            fontFamily:    "'Josefin Sans', sans-serif",
            fontSize:      14,
            letterSpacing: 4,
            color:         'var(--text2)',
            textTransform: 'uppercase',
            cursor:        'pointer',
            padding:       '4px 0',
            transition:    'color .2s',
          }}
          onMouseEnter={(e) => (e.target.style.color = 'var(--accent)')}
          onMouseLeave={(e) => (e.target.style.color = 'var(--text2)')}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

/* ── Navbar ── */
export default function Navbar({ menuOpen, setMenuOpen, playing, toggleMusic, scrollTo, isMobile }) {
  return (
    <>
      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNav={scrollTo}
      />

      <nav
        className="nav-glass"
        style={{
          position:       'fixed',
          top:            0,
          left:           0,
          right:          0,
          zIndex:         50,
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          padding:        isMobile ? '13px 18px' : '14px 40px',
        }}
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo('hero')}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <span className="font-script" style={{ fontSize: isMobile ? 20 : 24, color: 'var(--accent)' }}>
            Parthi ♥ Yoga
          </span>
        </button>

        {/* Mobile: music + hamburger */}
        {isMobile ? (
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <MusicBtn playing={playing} onClick={toggleMusic} />
            <button
              onClick={() => setMenuOpen(true)}
              style={{ background: 'none', border: 'none', color: 'var(--accent)', fontSize: 24, cursor: 'pointer' }}
            >
              ☰
            </button>
          </div>
        ) : (
          /* Desktop: full links */
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            {NAV_LINKS.map(([id, label]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                style={{
                  background:    'none',
                  border:        'none',
                  fontFamily:    "'Josefin Sans', sans-serif",
                  fontSize:      11,
                  letterSpacing: 2.5,
                  color:         'var(--text3)',
                  textTransform: 'uppercase',
                  cursor:        'pointer',
                  transition:    'color .25s',
                }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--accent)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--text3)')}
              >
                {label}
              </button>
            ))}
            <MusicBtn playing={playing} onClick={toggleMusic} />
          </div>
        )}
      </nav>
    </>
  );
}

function MusicBtn({ playing, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        background:   'rgba(255,107,129,.1)',
        border:       '1.5px solid rgba(255,107,129,.3)',
        borderRadius: '50%',
        width:        38,
        height:       38,
        color:        'var(--primary)',
        fontSize:     15,
        cursor:       'pointer',
        display:      'flex',
        alignItems:   'center',
        justifyContent: 'center',
        transition:   'all .25s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,107,129,.2)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,107,129,.1)')}
    >
      {playing ? '⏸' : '♪'}
    </button>
  );
}
