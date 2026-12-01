import { useEffect, useRef, useState } from 'react';
import './Section.css';
import './Adopt.css';

// Placeholder data. Later this will come from the database.
const featured = { name: '[PET NAME]', details: '[BREED] · [AGE] · [GENDER]', place: '[AREA, CITY]' };
const pets = [1, 2, 3, 4, 5].map((n) => ({
  id: n,
  name: '[PET NAME]',
  details: '[BREED] · [AGE] · [GENDER]',
  place: '[AREA, CITY]',
}));

const SPEED = 30;      // scroll speed in pixels per second
const END_PAUSE = 1.5; // seconds to wait at the end before starting over

export default function Adopt() {
  const listRef = useRef(null);
  const hovering = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = listRef.current;
    if (!el || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let frame;
    let pos = 0;
    let wait = 0;
    let last = performance.now();

    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;

      // On desktop the list is a column (scrolls down), on mobile a row (scrolls right)
      const horizontal = getComputedStyle(el).flexDirection === 'row';
      const max = horizontal ? el.scrollWidth - el.clientWidth : el.scrollHeight - el.clientHeight;
      const apply = (p) => { if (horizontal) el.scrollLeft = p; else el.scrollTop = p; };

      // only move when there are more pets than fit, and nobody is interacting
      if (max > 1 && !hovering.current) {
        const current = horizontal ? el.scrollLeft : el.scrollTop;
        if (Math.abs(current - pos) > 2) pos = current; // the user scrolled by hand

        if (wait > 0) {
          wait -= dt;
        } else if (pos >= max - 1) {
          pos = 0;            // back to the start
          apply(0);
          wait = END_PAUSE;
        } else {
          pos = Math.min(pos + SPEED * dt, max);
          apply(pos);
          if (pos >= max) wait = END_PAUSE;
        }
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused]);

  const hold = () => { hovering.current = true; };
  const release = () => { hovering.current = false; };
  const releaseLater = () => setTimeout(release, 3000); // touch: resume after 3 seconds

  return (
    <section className="section ad">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">Adopt</div>
            <h2 className="section-title">Pets for adoption</h2>
            <p className="section-sub">Every one of them is waiting for a home. Meet your new best friend.</p>
          </div>
          <div className="ad-controls">
            <button className="ad-pause" aria-pressed={paused} onClick={() => setPaused(!paused)}>
              {paused ? '▶ Play' : '❚❚ Pause'}
            </button>
            <a href="#" className="view-all">View all pets →</a>
          </div>
        </div>

        <div className="ad-grid">
          <article className="ad-feature">
            <span className="ad-photo-label">pet photo</span>
            <span className="ad-badge">Pet of the week</span>
            <div className="ad-info">
              <div>
                <strong>{featured.name}</strong>
                <span>{featured.details}</span>
                <span>{featured.place}</span>
              </div>
              <a href="#" className="ad-cta">Meet {featured.name}</a>
            </div>
          </article>

          <div
            className="ad-list"
            ref={listRef}
            tabIndex={0}
            aria-label="More pets for adoption"
            onMouseEnter={hold}
            onMouseLeave={release}
            onFocus={hold}
            onBlur={release}
            onTouchStart={hold}
            onTouchEnd={releaseLater}
          >
            {pets.map((p) => (
              <article className="ad-row" key={p.id}>
                <div className="ad-row-photo">photo</div>
                <div className="ad-row-body">
                  <strong>{p.name}</strong>
                  <span>{p.details}</span>
                  <span>{p.place}</span>
                  <a href="#">Meet {p.name} →</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
