import { forwardRef } from 'react';

// Headline words: W E L C O M E   I T Z   F I Z Z
const HEADLINE_WORDS = ['WELCOME', 'ITZ', 'FIZZ'];

/**
 * Headline — receives a forwarded ref so HeroSection can
 * query `.letter` spans for GSAP stagger animation.
 */
const Headline = forwardRef(function Headline(_, ref) {
  return (
    <div
      ref={ref}
      className="relative z-10 flex flex-col items-center mt-10 md:mt-12 px-4 select-none"
    >
      {/* Row 1 — WELCOME */}
      <div className="flex gap-[0.55em] md:gap-[0.7em] flex-wrap justify-center">
        {HEADLINE_WORDS[0].split('').map((char, i) => (
          <span
            key={`w-${i}`}
            className="letter font-extralight leading-none"
            style={{
              fontSize: 'clamp(2rem, 5.5vw, 6rem)',
              color: '#ffffff',
              letterSpacing: '0.04em',
              display: 'inline-block',
            }}
          >
            {char}
          </span>
        ))}
      </div>

      {/* Row 2 — ITZ + FIZZ
           Each word is wrapped in its own flex group so letters of the
           same word always stay together on narrow viewports. */}
      <div
        className="flex flex-wrap justify-center mt-2 md:mt-3"
        style={{ gap: 'clamp(1.6rem, 5vw, 4.5rem)' }}
      >
        {HEADLINE_WORDS.slice(1).map((word, wi) => (
          <div key={wi} className="flex" style={{ gap: '0.55em' }}>
            {word.split('').map((char, ci) => (
              <span
                key={`${wi}-${ci}`}
                className="letter font-extralight leading-none"
                style={{
                  fontSize: 'clamp(2rem, 5.5vw, 6rem)',
                  // FIZZ rendered in accent colour
                  color: wi === 1 ? 'rgba(150,124,255,0.95)' : '#ffffff',
                  letterSpacing: '0.04em',
                  display: 'inline-block',
                }}
              >
                {char}
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* Decorative rule */}
      <div
        className="mt-5 h-px"
        style={{
          width: 'clamp(60px, 12vw, 120px)',
          background:
            'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
        }}
      />
    </div>
  );
});

export default Headline;
