import { forwardRef } from 'react';

/**
 * ScrollHint — the "Scroll" label + animated gradient line at the
 * bottom-centre of the hero. Receives a forwarded ref so HeroSection
 * can fade it in via GSAP at the end of the intro timeline.
 */
const ScrollHint = forwardRef(function ScrollHint(_, ref) {
  return (
    <div
      ref={ref}
      className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      style={{ zIndex: 2 }}
    >
      <span
        style={{
          fontSize: '0.58rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.28)',
        }}
      >
        Scroll
      </span>

      {/* Gradient line */}
      <div
        className="w-px"
        style={{
          height: '36px',
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.28), transparent)',
        }}
      />
    </div>
  );
});

export default ScrollHint;
