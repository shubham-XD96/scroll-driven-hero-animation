import ThemeToggle from './ThemeToggle';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = ['Work', 'Services', 'About'];

export default function Navbar() {
  const { isDark } = useTheme();

  const borderColor    = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)';
  const bgColor        = isDark ? 'rgba(8,8,8,0.55)'       : 'rgba(237,232,255,0.78)';
  const linkColor      = isDark ? 'rgba(255,255,255,0.42)' : 'rgba(30,20,80,0.45)';
  const linkHoverColor = isDark ? 'rgba(255,255,255,0.92)' : 'rgba(30,20,80,0.9)';
  const brandColor     = isDark ? 'rgba(255,255,255,0.75)' : 'rgba(30,20,80,0.72)';
  const brandHover     = isDark ? '#ffffff'                : 'rgba(20,10,60,1)';
  const dividerColor   = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(30,20,80,0.12)';
  const ctaColor       = isDark ? 'rgba(255,255,255,0.72)' : 'rgba(80,50,180,0.85)';
  const ctaBorder      = isDark ? 'rgba(255,255,255,0.14)' : 'rgba(120,80,220,0.28)';
  const hamburgerColor = isDark ? 'rgba(255,255,255,0.5)'  : 'rgba(30,20,80,0.5)';

  return (
    <header
      className="relative z-20 w-full"
      style={{
        borderBottom: `1px solid ${borderColor}`,
        background: bgColor,
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        transition: 'background 0.4s ease, border-color 0.4s ease',
      }}
    >
      {/* Thin accent line at very top */}
      <div
        style={{
          height: '2px',
          background: isDark
            ? 'linear-gradient(90deg, transparent 0%, rgba(140,120,255,0.7) 40%, rgba(192,132,252,0.7) 60%, transparent 100%)'
            : 'linear-gradient(90deg, transparent 0%, rgba(109,40,217,0.9) 30%, rgba(192,80,252,0.9) 60%, rgba(236,72,153,0.6) 80%, transparent 100%)',
        }}
      />

      <div className="flex items-center justify-between px-6 md:px-14 py-5">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-2 no-underline"
          style={{ textDecoration: 'none' }}
        >
          {/* Mini logo mark */}
          <span
            style={{
              display: 'inline-flex',
              width: '22px',
              height: '22px',
              borderRadius: '5px',
              background:
                'linear-gradient(135deg, rgba(140,120,255,0.9), rgba(192,132,252,0.8))',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <rect x="0" y="0" width="4.2" height="4.2" rx="1" fill="white" />
              <rect x="5.8" y="0" width="4.2" height="4.2" rx="1" fill="white" opacity="0.6" />
              <rect x="0" y="5.8" width="4.2" height="4.2" rx="1" fill="white" opacity="0.6" />
              <rect x="5.8" y="5.8" width="4.2" height="4.2" rx="1" fill="white" opacity="0.3" />
            </svg>
          </span>

          {/* Brand name */}
          <span
            style={{
              fontSize: '0.72rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: brandColor,
              fontWeight: 400,
              lineHeight: 1,
              transition: 'color 0.3s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = brandHover)}
            onMouseLeave={(e) => (e.currentTarget.style.color = brandColor)}
          >
            Itzfizz
            <span
              style={{
                marginLeft: '0.4em',
                color: 'rgba(192,132,252,0.85)',
                letterSpacing: '0.3em',
              }}
            >
              Studio
            </span>
          </span>
        </a>

        {/* Nav links — desktop */}
        <nav className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((item) => (
              <a
                key={item}
                href="#"
                className="nav-link"
                style={{ color: linkColor }}
                onMouseEnter={(e) => (e.currentTarget.style.color = linkHoverColor)}
                onMouseLeave={(e) => (e.currentTarget.style.color = linkColor)}
              >
                {item}
              </a>
            ))}

            {/* Divider */}
            <span
              style={{
                width: '1px',
                height: '14px',
                background: dividerColor,
                display: 'inline-block',
              }}
            />

            {/* Theme toggle */}
            <ThemeToggle />
          <a href="#" className="nav-cta"
            style={{ color: ctaColor, border: `1px solid ${ctaBorder}` }}>
            Get in Touch
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] p-1"
          aria-label="Menu"
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              style={{
                display: 'block',
                width: n === 2 ? '18px' : '24px',
                height: '1.5px',
                background: hamburgerColor,
                transition: 'width 0.3s',
              }}
            />
          ))}
        </button>
      </div>
    </header>
  );
}
