import { useState } from 'react';
import Confetti from './Confetti';
import { QUIZ_QUESTIONS } from '../data/content';

const RESULT_MSGS = [
  'Keep learning! 💗',
  'Getting warmer! 🌸',
  'You know us well! ✨',
  'Perfect — true love! 💖',
];

export default function Quiz() {
  const [step,   setStep]   = useState(0);
  const [score,  setScore]  = useState(0);
  const [chosen, setChosen] = useState(null);
  const [done,   setDone]   = useState(false);
  const [confOn, setConfOn] = useState(false);

  const pick = (i) => {
    if (chosen !== null) return;
    setChosen(i);
    if (i === QUIZ_QUESTIONS[step].a) setScore((s) => s + 1);
    setTimeout(() => {
      if (step + 1 >= QUIZ_QUESTIONS.length) {
        setDone(true);
        setConfOn(true);
        setTimeout(() => setConfOn(false), 6500);
      } else {
        setStep((s) => s + 1);
        setChosen(null);
      }
    }, 950);
  };

  const reset = () => {
    setStep(0);
    setScore(0);
    setChosen(null);
    setDone(false);
  };

  const q = QUIZ_QUESTIONS[step];

  return (
    <div
      className="card"
      style={{
        borderRadius: 28,
        padding:      'clamp(24px,5vw,36px)',
        maxWidth:     560,
        margin:       '0 auto',
        boxShadow:    '0 8px 40px rgba(196,69,105,.1)',
      }}
    >
      <Confetti active={confOn} />

      {!done ? (
        <>
          {/* Progress header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <span
              className="font-body"
              style={{ fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--primary)' }}
            >
              Question {step + 1} / {QUIZ_QUESTIONS.length}
            </span>
            <div style={{ display: 'flex', gap: 6 }}>
              {QUIZ_QUESTIONS.map((_, i) => (
                <div
                  key={i}
                  style={{
                    width:      30,
                    height:     3,
                    borderRadius: 4,
                    background: i <= step ? 'var(--primary)' : 'var(--secondary)',
                    transition: 'background .3s',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Question */}
          <p
            className="font-display"
            style={{ fontSize: 'clamp(16px,3.5vw,20px)', color: 'var(--text)', marginBottom: 24, lineHeight: 1.4 }}
          >
            {q.q}
          </p>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {q.opts.map((opt, i) => {
              let bg = 'rgba(255,107,129,.05)';
              let bc = 'rgba(255,107,129,.2)';
              if (chosen !== null) {
                if (i === q.a)               { bg = 'rgba(80,180,80,.1)';  bc = 'rgba(60,180,80,.5)'; }
                else if (i === chosen)       { bg = 'rgba(220,80,80,.08)'; bc = 'rgba(220,80,80,.4)'; }
              }
              return (
                <button
                  key={i}
                  onClick={() => pick(i)}
                  style={{
                    background:  bg,
                    border:      `1.5px solid ${bc}`,
                    borderRadius: 12,
                    padding:     '12px 16px',
                    color:       'var(--text)',
                    fontFamily:  "'Josefin Sans', sans-serif",
                    fontSize:    14,
                    textAlign:   'left',
                    cursor:      chosen !== null ? 'not-allowed' : 'pointer',
                    transition:  'all .3s',
                  }}
                >
                  <span style={{ color: 'var(--primary)', marginRight: 10, fontWeight: 700 }}>
                    {String.fromCharCode(65 + i)}.
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>
        </>
      ) : (
        /* Result screen */
        <div className="fade-up" style={{ textAlign: 'center' }}>
          <div className="heartbeat-anim" style={{ display: 'inline-block', fontSize: 64, marginBottom: 16 }}>
            💖
          </div>
          <p
            className="font-display"
            style={{ fontSize: 'clamp(18px,4vw,26px)', color: 'var(--accent)', marginBottom: 8 }}
          >
            {RESULT_MSGS[Math.min(score - 1, RESULT_MSGS.length - 1)] || RESULT_MSGS[0]}
          </p>
          <p
            className="font-body"
            style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 24 }}
          >
            Parthi &amp; Yoga — {score}/{QUIZ_QUESTIONS.length} perfect answers 💗
          </p>
          <button
            onClick={reset}
            style={{
              background:    'linear-gradient(135deg,var(--primary),var(--accent))',
              border:        'none',
              borderRadius:  50,
              padding:       '12px 32px',
              color:         '#fff',
              fontFamily:    "'Josefin Sans', sans-serif",
              fontSize:      12,
              fontWeight:    700,
              letterSpacing: 2,
              cursor:        'pointer',
              textTransform: 'uppercase',
              boxShadow:     '0 4px 20px rgba(196,69,105,.3)',
            }}
          >
            Play Again ↺
          </button>
        </div>
      )}
    </div>
  );
}
