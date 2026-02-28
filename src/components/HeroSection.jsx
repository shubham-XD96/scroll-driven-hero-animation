import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar      from "./Navbar";
import Headline    from "./Headline";
import CarSVG      from "./CarSVG";
import Stats       from "./Stats";
import ScrollHint  from "./ScrollHint";
import { useTheme } from "../context/ThemeContext";

gsap.registerPlugin(ScrollTrigger);

/*  HeroSection 
   Orchestrates layout, holds all refs, and owns every GSAP animation.
   Child components are purely presentational.
 */
export default function HeroSection() {
  const sectionRef    = useRef(null);
  const headlineRef   = useRef(null);
  const statsRef      = useRef([]);
  const carRef        = useRef(null);
  const scrollHintRef = useRef(null);

  const { isDark } = useTheme();

  // Theme tokens
  const heroBg      = isDark ? '#080808'                  : 'linear-gradient(155deg, #ede8ff 0%, #eef6ff 40%, #fce8ff 100%)';
  const dotColor    = isDark ? 'rgba(255,255,255,0.06)'   : 'rgba(100,60,220,0.1)';
  const glowBg      = isDark
    ? 'radial-gradient(ellipse 65% 45% at 50% 62%, rgba(100,80,210,0.13) 0%, transparent 70%)'
    : 'radial-gradient(ellipse 65% 45% at 50% 62%, rgba(120,60,220,0.14) 0%, transparent 70%)';
  const topFade     = isDark ? 'rgba(8,8,8,0.8)'          : 'rgba(237,232,255,0.75)';
  const bottomFade  = isDark ? 'rgba(8,8,8,0.85)'         : 'rgba(252,232,255,0.8)';
  const belowBg     = isDark ? '#0c0c12'                  : 'linear-gradient(135deg, #e8e2ff 0%, #fce4ff 100%)';
  const taglineColor= isDark ? 'rgba(255,255,255,0.35)'   : 'rgba(70,30,130,0.55)';

  // Callback ref used by <Stats> to populate statsRef array
  const setStatRef = (el, index) => {
    statsRef.current[index] = el;
  };

  useEffect(() => {
    const ctx = gsap.context(() => {

      /*  1. Intro animations  */
      const letters = headlineRef.current.querySelectorAll(".letter");
      const loadTl  = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Headline letters staggered — fade + rise + subtle skew
      loadTl.fromTo(
        letters,
        { opacity: 0, y: 55, skewX: 6 },
        { opacity: 1, y: 0, skewX: 0, stagger: 0.045, duration: 0.85 }
      );

      // Stats one-by-one
      loadTl.fromTo(
        statsRef.current.filter(Boolean),
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, stagger: 0.2, duration: 0.65, ease: "power2.out" },
        "-=0.4"
      );

      // Car fades in after stats
      loadTl.fromTo(
        carRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' },
        '-=0.3'
      );

      // Scroll hint fades in last
      loadTl.fromTo(
        scrollHintRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        '-=0.15'
      );

      /*  2. Scroll-driven animation (ScrollTrigger)  */
      // Hero is pinned for 100vh of scroll; car sweeps left → right.
      // xPercent is relative to the element's own width, so -50 centers it
      // at left:50%, then we offset by ±58 for the sweep range.
      // No translateX on the wrapper → no conflict with GSAP's transform.
      gsap.fromTo(
        carRef.current,
        { xPercent: -50 - 58 },
        {
          xPercent: -50 + 58,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=100%",
            scrub: 1.5,
            pin: true,
            anticipatePin: 1,
          },
        }
      );
    }, sectionRef);

    // Recalculate scroll positions after fonts/layout settle
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* 
          Hero Section — exactly 100 vh above-the-fold
       */}
      <section
        ref={sectionRef}
        className="relative w-full overflow-hidden flex flex-col"
        style={{ height: "100vh", background: heroBg, transition: 'background 0.4s ease' }}
      >
        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, ${dotColor} 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
        {/* Radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: glowBg }}
        />
        {/* Top fade */}
        <div
          className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: `linear-gradient(to bottom, ${topFade}, transparent)` }}
        />
        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
          style={{
            background: `linear-gradient(to top, ${bottomFade}, transparent)`,
            zIndex: 1,
          }}
        />

        {/*  Child components  */}
        <Navbar />

        <Headline ref={headlineRef} />

        {/* Car — scroll-driven via carRef.
             Centered via left:50% only (no translateX) so GSAP's xPercent
             has full ownership of the transform and -50 offset centers it. */}
        <div
          ref={carRef}
          className="absolute"
          style={{
            bottom: "20%",
            left: "50%",
            width: "clamp(340px, 72vw, 760px)",
            willChange: "transform",
            opacity: 0,
          }}
          aria-hidden="true"
        >
          <CarSVG isDark={isDark} />
        </div>

        <Stats itemRef={setStatRef} />

        <ScrollHint ref={scrollHintRef} />
      </section>

      {/* 
          Below-fold — provides scroll distance for the hero pin
       */}
      <section
        className="relative w-full flex flex-col items-center justify-center px-6 py-28 md:py-36"
        style={{ background: belowBg, minHeight: "60vh", transition: 'background 0.4s ease' }}
      >
        <p
          className="text-center font-light max-w-xl"
          style={{
            fontSize: "clamp(1rem, 2vw, 1.25rem)",
            color: taglineColor,
            lineHeight: 1.8,
            letterSpacing: "0.04em",
            transition: 'color 0.4s ease',
          }}
        >
          Crafting premium digital experiences that move fast, look incredible,
          and leave a lasting impression.
        </p>
      </section>
    </>
  );
}
