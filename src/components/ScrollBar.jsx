import { useState, useEffect } from 'react';

export default function ScrollBar() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.documentElement;
      const val = Math.min(
        100,
        Math.max(0, (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100)
      );
      setPct(val);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return <div id="scroll-prog" style={{ width: pct + '%' }} />;
}
