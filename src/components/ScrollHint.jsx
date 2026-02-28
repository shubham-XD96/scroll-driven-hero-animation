import { forwardRef, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { useTheme } from '../context/ThemeContext';

/**
 * ScrollHint — the "Scroll" label + pulsing gradient line at the
 * bottom-centre of the hero. Receives a forwarded ref so HeroSection
 * can fade it in via GSAP at the end of the intro timeline.
 * The line runs its own infinite pulse independently.
 */
const ScrollHint = forwardRef(function ScrollHint(_, ref) {
  const lineRef = useRef(null);
  const { isDark } = useTheme();

  const textColor = isDark ? 'rgba(255,255,255,0.28)' : 'rgba(100,50,200,0.55)';
  const lineGrad  = isDark
    ? 'linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)'
    : 'linear-gradient(to bottom, rgba(124,58,237,0.7), rgba(192,132,252,0.2), transparent)';

  useEffect(() => {
    // Infinite scaleY pulse on the gradient line — self-contained, does not
    // conflict with the parent fade-in because it targets a different element.
    const anim = gsap.fromTo(
      lineRef.current,
      { scaleY: 0.35, opacity: 0.15, transformOrigin: 'top center' },
      {
        scaleY: 1,
        opacity: 1,
        duration: 1.15,
        ease: 'power1.inOut',
        repeat: -1,
        yoyo: true,
        // Delay matches intro timeline length so pulse only starts after
        // HeroSection has fully faded this component in — no wasted GPU cycles.
        delay: 2.5,
      }
    );
    return () => anim.kill();
  }, []);

  return (
    // Root div starts invisible; HeroSection's intro timeline fades it in.
    <div
      ref={ref}
      className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      style={{ zIndex: 2, opacity: 0 }}
    >
      <span
        style={{
          fontSize: '0.58rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: textColor,
        }}
      >
        Scroll
      </span>

      {/* Pulsing gradient line */}
      <div
        ref={lineRef}
        className="w-px"
        style={{
          height: '36px',
          background: lineGrad,
        }}
      />
    </div>
  );
});

export default ScrollHint;
