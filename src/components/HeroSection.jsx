import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ─── Data ─────────────────────────────────────────────────────────── */
const STATS = [
  { value: '95%',  label: 'Customer Satisfaction' },
  { value: '2.5x', label: 'Faster Delivery'        },
  { value: '100+', label: 'Projects Delivered'      },
];

// Headline split into individual letters per word for stagger
// Displayed as: W E L C O M E   I T Z   F I Z Z
const HEADLINE_WORDS = ['WELCOME', 'ITZ', 'FIZZ'];

/* ─── Premium wireframe car SVG ──────────────────────────────────── */
function CarSVG() {
  const spokeAngles = [0, 60, 120, 180, 240, 300];

  return (
    <svg
      viewBox="0 0 820 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <defs>
        {/* Glow filter for premium look */}
        <filter id="glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Horizontal gradient so edges fade */}
        <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="30%"  stopColor="#ffffff" stopOpacity="1"    />
          <stop offset="70%"  stopColor="#ffffff" stopOpacity="1"    />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.55" />
        </linearGradient>

        {/* Accent colour gradient for FIZZ letters echo */}
        <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#8c78ff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#c084fc" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* Ground shadow ellipse */}
      <ellipse cx="410" cy="200" rx="335" ry="7"
        fill="rgba(255,255,255,0.04)" />

      {/* ── Car body ─────────────────────────────────────────── */}
      <path
        d="M 85  160
           L 85  132
           Q 88  116  112 106
           L 195  70
           Q 228  57  282  53
           L 528  53
           Q 590  55  628  77
           L 708  118
           Q 728  132  729  148
           L 729  160 Z"
        stroke="url(#bodyGrad)"
        strokeWidth="2.5"
        fill="rgba(255,255,255,0.035)"
        filter="url(#glow)"
      />

      {/* ── Cabin / glass area ────────────────────────────────── */}
      <path
        d="M 205  72
           L 238  58
           Q 268  52  320  51
           L 510  51
           Q 558  53  587  70
           L 615  104
           L 205  104 Z"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="1.5"
        fill="rgba(130,160,255,0.07)"
      />
      {/* Window centre pillar */}
      <line x1="405" y1="51" x2="405" y2="104"
        stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />

      {/* ── Door panel lines ──────────────────────────────────── */}
      <line x1="315" y1="104" x2="304" y2="160"
        stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
      <line x1="510" y1="104" x2="521" y2="160"
        stroke="rgba(255,255,255,0.25)" strokeWidth="1" />

      {/* ── Accent underline / side skirt ─────────────────────── */}
      <path d="M 88 157 L 728 157"
        stroke="url(#accentGrad)" strokeWidth="1" opacity="0.5" />

      {/* ── Front bumper detail ───────────────────────────────── */}
      <path d="M 715 130 L 742 133 L 742 150 L 710 150"
        stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" fill="none" />
      {/* Headlight main */}
      <rect x="730" y="128" width="24" height="8" rx="4"
        fill="white" opacity="0.95" filter="url(#glow)" />
      {/* DRL */}
      <rect x="730" y="140" width="17" height="5" rx="2.5"
        fill="rgba(255,220,80,0.85)" filter="url(#glow)" />

      {/* ── Rear bumper detail ────────────────────────────────── */}
      <path d="M 100 130 L 72 133 L 72 150 L 104 150"
        stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" fill="none" />
      {/* Tail light */}
      <rect x="66" y="128" width="20" height="8" rx="4"
        fill="#ff3030" opacity="0.9" filter="url(#glow)" />
      {/* Brake strip */}
      <rect x="66" y="140" width="14" height="5" rx="2.5"
        fill="rgba(255,80,80,0.65)" />

      {/* ── Front wheel ──────────────────────────────────────── */}
      <circle cx="602" cy="168" r="44"
        stroke="white" strokeWidth="2.5"
        fill="rgba(0,0,0,0.45)" filter="url(#glow)" />
      <circle cx="602" cy="168" r="29"
        stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" />
      <circle cx="602" cy="168" r="10"
        fill="white" opacity="0.88" />
      {spokeAngles.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <line key={`fs-${angle}`}
            x1={602 + 10 * Math.cos(rad)} y1={168 + 10 * Math.sin(rad)}
            x2={602 + 29 * Math.cos(rad)} y2={168 + 29 * Math.sin(rad)}
            stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        );
      })}

      {/* ── Rear wheel ───────────────────────────────────────── */}
      <circle cx="212" cy="168" r="44"
        stroke="white" strokeWidth="2.5"
        fill="rgba(0,0,0,0.45)" filter="url(#glow)" />
      <circle cx="212" cy="168" r="29"
        stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" />
      <circle cx="212" cy="168" r="10"
        fill="white" opacity="0.88" />
      {spokeAngles.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <line key={`rs-${angle}`}
            x1={212 + 10 * Math.cos(rad)} y1={168 + 10 * Math.sin(rad)}
            x2={212 + 29 * Math.cos(rad)} y2={168 + 29 * Math.sin(rad)}
            stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        );
      })}
    </svg>
  );
}

/* ─── HeroSection ───────────────────────────────────────────────────── */
export default function HeroSection() {
  const sectionRef   = useRef(null);
  const headlineRef  = useRef(null);
  const statsRef     = useRef([]);
  const carRef       = useRef(null);
  const scrollHintRef = useRef(null);

  useEffect(() => {
    // Scoped GSAP context — auto-cleans on unmount
    const ctx = gsap.context(() => {

      /* ── 1. Initial load animations ─────────────────────── */
      const letters = headlineRef.current.querySelectorAll('.letter');

      const loadTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Headline: each letter staggered (fade-in + rise + subtle skew)
      loadTl.fromTo(
        letters,
        { opacity: 0, y: 55, skewX: 6 },
        {
          opacity: 1,
          y: 0,
          skewX: 0,
          stagger: 0.045,
          duration: 0.85,
        }
      );

      // Stats: one by one after headline
      loadTl.fromTo(
        statsRef.current.filter(Boolean),
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.2,
          duration: 0.65,
          ease: 'power2.out',
        },
        '-=0.4'
      );

      // Scroll hint fades in last
      loadTl.fromTo(
        scrollHintRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        '-=0.15'
      );

      /* ── 2. Scroll-driven animation (ScrollTrigger) ──────── */
      // The hero section is pinned for one viewport-height of scroll.
      // The car translates from far-left to far-right (progress-driven, scrubbed).
      gsap.fromTo(
        carRef.current,
        { xPercent: -58 },
        {
          xPercent: 58,
          ease: 'power1.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=100%',          // pin for exactly 100vh of scroll
            scrub: 1.5,             // lag = smooth, natural feel
            pin: true,
            anticipatePin: 1,
          },
        }
      );
    }, sectionRef); // scope to section

    return () => ctx.revert(); // cleanup
  }, []);

  return (
    <>
      {/* ══════════════════════════════════════════════════════════
          Hero Section — exactly 100 vh above-the-fold
      ══════════════════════════════════════════════════════════ */}
      <section
        ref={sectionRef}
        className="relative w-full overflow-hidden flex flex-col"
        style={{ height: '100vh', background: '#080808' }}
      >
        {/* ── Background layers ─────────────────────────────── */}
        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        {/* Radial glow behind car area */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 45% at 50% 62%, rgba(100,80,210,0.13) 0%, transparent 70%)',
          }}
        />
        {/* Top fade */}
        <div
          className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, rgba(8,8,8,0.8), transparent)',
          }}
        />
        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(8,8,8,0.85), transparent)',
            zIndex: 1,
          }}
        />

        {/* ── Navigation / brand bar ────────────────────────── */}
        <header className="relative z-10 flex items-center justify-between px-6 md:px-14 pt-7">
          <span
            className="text-xs tracking-[0.35em] uppercase"
            style={{ color: 'rgba(255,255,255,0.35)' }}
          >
            Itzfizz Studio
          </span>
          <nav className="hidden md:flex items-center gap-10">
            {['Work', 'Services', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs tracking-[0.22em] uppercase transition-colors duration-300"
                style={{ color: 'rgba(255,255,255,0.35)' }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = 'rgba(255,255,255,0.85)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')
                }
              >
                {item}
              </a>
            ))}
          </nav>
        </header>

        {/* ── Headline ──────────────────────────────────────── */}
        {/*
          Renders as two rows:
            Row 1 → W  E  L  C  O  M  E
            Row 2 → I  T  Z     F  I  Z  Z
          Each letter is a .letter span for GSAP stagger.
          word-spacing via gap on the container creates the
          visible word gaps as specified in the README.
        */}
        <div
          ref={headlineRef}
          className="relative z-10 flex flex-col items-center mt-10 md:mt-12 px-4 select-none"
        >
          {/* Row 1 — WELCOME */}
          <div className="flex gap-[0.55em] md:gap-[0.7em] flex-wrap justify-center">
            {'WELCOME'.split('').map((char, i) => (
              <span
                key={`w-${i}`}
                className="letter font-extralight leading-none"
                style={{
                  fontSize: 'clamp(2rem, 5.5vw, 6rem)',
                  color: '#ffffff',
                  letterSpacing: '0.04em',
                  display: 'inline-block', // required for GSAP y transform
                }}
              >
                {char}
              </span>
            ))}
          </div>

          {/* Row 2 — ITZ + FIZZ (word gap via larger margin) */}
          <div
            className="flex flex-wrap justify-center mt-2 md:mt-3"
            style={{ gap: '0.55em', columnGap: 'clamp(1.8rem, 5vw, 4.5rem)' }}
          >
            {HEADLINE_WORDS.slice(1).map((word, wi) =>
              word.split('').map((char, ci) => (
                <span
                  key={`${wi}-${ci}`}
                  className="letter font-extralight leading-none"
                  style={{
                    fontSize: 'clamp(2rem, 5.5vw, 6rem)',
                    color:
                      wi === 1
                        ? 'rgba(150,124,255,0.95)' // FIZZ in accent colour
                        : '#ffffff',
                    letterSpacing: '0.04em',
                    display: 'inline-block',
                  }}
                >
                  {char}
                </span>
              ))
            )}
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

        {/* ── Car visual (scroll-driven) ────────────────────── */}
        {/*
          Positioned absolutely in the lower-middle of the hero.
          xPercent starts at -58 (off-screen left) and ScrollTrigger
          scrubs it to +58 (off-screen right) as the user scrolls.
          willChange: transform ensures GPU compositing → 60 fps.
        */}
        <div
          ref={carRef}
          className="absolute left-1/2"
          style={{
            bottom: '20%',
            width: 'clamp(340px, 72vw, 760px)',
            transform: 'translateX(-50%)',
            willChange: 'transform',
          }}
          aria-hidden="true"
        >
          <CarSVG />
        </div>

        {/* ── Statistics ────────────────────────────────────── */}
        <div
          className="relative z-10 mt-auto mb-11 flex flex-wrap items-end justify-center gap-6 md:gap-16 px-6"
          style={{ zIndex: 2 }}
        >
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              ref={(el) => { statsRef.current[i] = el; }}
              className="flex flex-col items-center gap-1 text-center"
            >
              {/* Value */}
              <span
                className="font-light"
                style={{
                  fontSize: 'clamp(1.8rem, 3.5vw, 3rem)',
                  color: '#ffffff',
                  letterSpacing: '0.06em',
                }}
              >
                {stat.value}
              </span>
              {/* Separator */}
              <div
                className="w-6 h-px my-1"
                style={{ background: 'rgba(255,255,255,0.2)' }}
              />
              {/* Label */}
              <span
                style={{
                  fontSize: 'clamp(0.55rem, 1.1vw, 0.72rem)',
                  letterSpacing: '0.28em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.38)',
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* ── Scroll indicator ──────────────────────────────── */}
        <div
          ref={scrollHintRef}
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
          {/* Animated line */}
          <div
            className="w-px"
            style={{
              height: '36px',
              background:
                'linear-gradient(to bottom, rgba(255,255,255,0.28), transparent)',
            }}
          />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════
          Below-fold section — provides scroll distance so the
          hero pin / car animation can play out completely.
      ══════════════════════════════════════════════════════════ */}
      <section
        className="relative w-full flex flex-col items-center justify-center px-6 py-28 md:py-36"
        style={{ background: '#0c0c12', minHeight: '60vh' }}
      >
        <p
          className="text-center font-light max-w-xl"
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: 'rgba(255,255,255,0.35)',
            lineHeight: 1.8,
            letterSpacing: '0.04em',
          }}
        >
          Crafting premium digital experiences that move fast, look incredible,
          and leave a lasting impression.
        </p>
      </section>
    </>
  );
}
