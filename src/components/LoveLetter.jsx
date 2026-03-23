import { useState } from 'react';
import Confetti from './Confetti';

export default function LoveLetter() {
  const [open,  setOpen]  = useState(false);
  const [conf,  setConf]  = useState(false);

  const reveal = () => {
    setOpen(true);
    setConf(true);
    setTimeout(() => setConf(false), 6500);
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <Confetti active={conf} />

      {!open ? (
        /* Sealed envelope view */
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
          <div className="float-anim" style={{ fontSize: 'clamp(72px,15vw,100px)', display: 'inline-block' }}>
            💌
          </div>
          <p
            className="font-script"
            style={{ fontSize: 'clamp(18px,4vw,26px)', color: 'var(--accent)' }}
          >
            Yoga, this one's just for you…
          </p>
          <button
            className="glow-btn"
            onClick={reveal}
            style={{
              background:    'linear-gradient(135deg,var(--primary),var(--accent))',
              border:        'none',
              borderRadius:  50,
              padding:       '15px 44px',
              color:         '#fff',
              fontFamily:    "'Josefin Sans', sans-serif",
              fontSize:      13,
              fontWeight:    700,
              letterSpacing: 2.5,
              cursor:        'pointer',
              textTransform: 'uppercase',
            }}
          >
            Open My Letter 💌
          </button>
        </div>
      ) : (
        /* Open letter view */
        <div
          className="card"
          style={{
            maxWidth:   560,
            margin:     '0 auto',
            borderRadius: 28,
            padding:    'clamp(28px,6vw,44px)',
            textAlign:  'left',
            animation:  'revealPop .7s ease forwards',
            boxShadow:  '0 16px 60px rgba(196,69,105,.15)',
            border:     '1.5px solid rgba(255,107,129,.3)',
          }}
        >
          <div style={{ textAlign: 'center', fontSize: 48, marginBottom: 24 }}>💌</div>

          <h3
            className="font-display"
            style={{
              fontStyle:    'italic',
              textAlign:    'center',
              fontSize:     'clamp(20px,4vw,28px)',
              color:        'var(--accent)',
              marginBottom: 24,
            }}
          >
            My Dearest Yoga,
          </h3>

          <div
            className="font-script"
            style={{ color: 'var(--text)', fontSize: 'clamp(15px,3vw,18px)', lineHeight: 2 }}
          >
            <p style={{ marginBottom: 16 }}>
              Six years. Six years of mornings made brighter by the thought of you, of laughter
              that felt lighter because it was ours, of storms that felt survivable because we
              faced them together.
            </p>
            <p style={{ marginBottom: 16 }}>
              You walked into my life, Yoga, and quietly rearranged everything — in the most
              beautiful, irreversible way. You didn't just become part of my world. You became
              the reason I love my world.
            </p>
            <p style={{ marginBottom: 16 }}>
              I love the way you care. The way you see things I miss. The way you make ordinary
              Tuesday evenings feel like something worth remembering forever.
            </p>
            <p style={{ marginBottom: 24 }}>
              Thank you for six years of choosing me. I promise to spend the rest of mine
              choosing you, every single day, without a second thought.
            </p>
            <p
              className="font-display"
              style={{ fontStyle: 'italic', textAlign: 'right', color: 'var(--accent)', fontSize: 18 }}
            >
              Forever yours,<br />Parthi ♥
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
