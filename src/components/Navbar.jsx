const NAV_LINKS = ['Work', 'Services', 'About'];

export default function Navbar() {
  return (
    <header
      className="relative z-20 w-full"
      style={{
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        background: 'rgba(8,8,8,0.55)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
      }}
    >
      {/* Thin accent line at very top */}
      <div
        style={{
          height: '2px',
          background:
            'linear-gradient(90deg, transparent 0%, rgba(140,120,255,0.7) 40%, rgba(192,132,252,0.7) 60%, transparent 100%)',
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
              color: 'rgba(255,255,255,0.75)',
              fontWeight: 400,
              lineHeight: 1,
              transition: 'color 0.3s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')
            }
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
            <a key={item} href="#" className="nav-link">
              {item}
            </a>
          ))}

          {/* Divider */}
          <span
            style={{
              width: '1px',
              height: '14px',
              background: 'rgba(255,255,255,0.12)',
              display: 'inline-block',
            }}
          />

          {/* CTA */}
          <a href="#" className="nav-cta">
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
                background: 'rgba(255,255,255,0.5)',
                transition: 'width 0.3s',
              }}
            />
          ))}
        </button>
      </div>
    </header>
  );
}
