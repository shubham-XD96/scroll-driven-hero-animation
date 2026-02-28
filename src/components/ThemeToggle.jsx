import { useTheme } from '../context/ThemeContext';

/**
 * ThemeToggle
 * Pill-shaped button placed inside the Navbar.
 * Switches between dark and light mode via ThemeContext.
 */
export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  const border = isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)';
  const bg     = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';
  const color  = isDark ? 'rgba(255,255,255,0.75)' : 'rgba(0,0,0,0.75)';
  const hoverBg = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)';
  const hoverBorder = isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)';

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        padding: '6px 14px',
        borderRadius: '999px',
        border: `1px solid ${border}`,
        background: bg,
        color,
        fontSize: '0.68rem',
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        backdropFilter: 'blur(8px)',
        whiteSpace: 'nowrap',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = hoverBg;
        e.currentTarget.style.borderColor = hoverBorder;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = bg;
        e.currentTarget.style.borderColor = border;
      }}
    >
      <span style={{ fontSize: '0.85rem', lineHeight: 1 }}>
        {isDark ? '☀️' : '🌙'}
      </span>
      <span>{isDark ? 'Light' : 'Dark'}</span>
    </button>
  );
}
