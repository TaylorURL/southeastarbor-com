import { useEffect } from 'react';

/** Drawn straight into the document, not through state, so a click never re-renders
 * the page. Skipped for visitors who ask for less motion. */
export default function ClickSpark() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const onPointer = (event) => {
      if (event.button !== 0) return;
      const ring = document.createElement('span');
      ring.className = 'click-spark';
      ring.setAttribute('aria-hidden', 'true');
      ring.style.left = `${event.clientX}px`;
      ring.style.top = `${event.clientY}px`;
      document.body.appendChild(ring);
      ring.addEventListener('animationend', () => ring.remove(), { once: true });
    };
    document.addEventListener('pointerdown', onPointer, { passive: true });
    return () => document.removeEventListener('pointerdown', onPointer);
  }, []);
  return null;
}
