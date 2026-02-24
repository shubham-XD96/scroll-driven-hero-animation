import { forwardRef } from 'react';

const STATS = [
  { value: '95%',  label: 'Customer Satisfaction' },
  { value: '2.5x', label: 'Faster Delivery'        },
  { value: '100+', label: 'Projects Delivered'      },
];

/**
 * Stats — receives a forwarded ref (array-style via callback ref in parent)
 * so HeroSection can target individual stat elements for GSAP stagger.
 *
 * Props:
 *   itemRef  — callback ref: (el, index) => void
 */
export default function Stats({ itemRef }) {
  return (
    <div
      className="relative z-10 mt-auto mb-11 flex flex-wrap items-end justify-center gap-6 md:gap-16 px-6"
      style={{ zIndex: 2 }}
    >
      {STATS.map((stat, i) => (
        <div
          key={stat.label}
          ref={(el) => itemRef(el, i)}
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
  );
}
