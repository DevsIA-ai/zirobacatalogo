// SVG icons for Ziroba catalog — kept simple & geometric.

const Crown = ({ size = 60, color = '#F5C518', stroke, className }) => {
  // simple 5-point crown: base bar + 3 triangles + 2 small + 3 dots
  return (
    <svg viewBox="0 0 100 70" width={size} height={size * 0.7} className={className} aria-hidden="true">
      <g fill={color} stroke={stroke || 'none'} strokeWidth="1.5">
        {/* base */}
        <rect x="10" y="48" width="80" height="12" rx="1.5" />
        {/* points */}
        <polygon points="10,48 22,18 34,48" />
        <polygon points="34,48 50,4 66,48" />
        <polygon points="66,48 78,18 90,48" />
        {/* gems */}
        <circle cx="22" cy="18" r="3.5" />
        <circle cx="50" cy="6" r="4" />
        <circle cx="78" cy="18" r="3.5" />
        {/* base dots */}
        <circle cx="50" cy="54" r="2.2" fill={stroke ? color : '#fff'} opacity="0.85" />
      </g>
    </svg>
  );
};

// Outline crown for watermarks/light usage
const CrownOutline = ({ size = 200, color = '#ffffff', opacity = 0.08, className }) => (
  <svg viewBox="0 0 100 70" width={size} height={size * 0.7} className={className} style={{ opacity }} aria-hidden="true">
    <g fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round">
      <rect x="10" y="48" width="80" height="12" rx="1.5" />
      <polygon points="10,48 22,18 34,48" />
      <polygon points="34,48 50,4 66,48" />
      <polygon points="66,48 78,18 90,48" />
      <circle cx="22" cy="18" r="3.5" />
      <circle cx="50" cy="6" r="4" />
      <circle cx="78" cy="18" r="3.5" />
    </g>
  </svg>
);

// Mini crown used as bullet point in feature lists
const CrownBullet = ({ color = '#C99F0F' }) => (
  <svg viewBox="0 0 100 70" className="crown-bullet" aria-hidden="true">
    <g fill={color}>
      <rect x="10" y="48" width="80" height="12" rx="1.5" />
      <polygon points="10,48 22,18 34,48" />
      <polygon points="34,48 50,4 66,48" />
      <polygon points="66,48 78,18 90,48" />
      <circle cx="22" cy="18" r="3.5" />
      <circle cx="50" cy="6" r="4" />
      <circle cx="78" cy="18" r="3.5" />
    </g>
  </svg>
);

// Logo lockup
const ZirobaLogo = ({ size = 'lg', color = '#F9F7F2', crownColor = '#F5C518' }) => {
  const sizes = {
    sm: { letter: 18, crown: 22, gap: 4, tag: 8 },
    md: { letter: 36, crown: 44, gap: 8, tag: 10 },
    lg: { letter: 64, crown: 80, gap: 14, tag: 13 },
    xl: { letter: 96, crown: 110, gap: 20, tag: 16 },
  };
  const s = sizes[size] || sizes.lg;
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: s.gap, color }}>
      <Crown size={s.crown} color={crownColor} />
      <div style={{
        fontFamily: 'Montserrat, sans-serif',
        fontWeight: 900,
        letterSpacing: '0.16em',
        fontSize: s.letter,
        lineHeight: 1,
        color,
      }}>ZIROBA</div>
      <div style={{
        fontFamily: 'DM Sans, sans-serif',
        fontWeight: 500,
        fontSize: s.tag,
        letterSpacing: '0.35em',
        textTransform: 'uppercase',
        color,
        opacity: 0.85,
      }}>México</div>
    </div>
  );
};

// Tiny logo for footers (no crown)
const ZirobaWordmark = ({ color = '#2E8B7A', size = 11 }) => (
  <span style={{
    fontFamily: 'Montserrat, sans-serif',
    fontWeight: 900,
    letterSpacing: '0.18em',
    fontSize: size,
    color,
  }}>ZIROBA</span>
);

// Quality seal: rediseñado, limpio, no kitsch
const QualitySeal = ({ size = 88 }) => (
  <div style={{ width: size, height: size }} className="quality-seal">
    <div className="qs-100">100</div>
    <div className="qs-cal">CALIDAD</div>
    <div className="qs-dot"></div>
  </div>
);

// Line icons for contact page
const IconPhone = ({ size = 18, color = '#2E8B7A' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0 1 22 16.92z"/>
  </svg>
);
const IconWhats = ({ size = 18, color = '#2E8B7A' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
  </svg>
);
const IconMail = ({ size = 18, color = '#2E8B7A' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2"/>
    <path d="m3 7 9 6 9-6"/>
  </svg>
);
const IconWeb = ({ size = 18, color = '#2E8B7A' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9"/>
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
  </svg>
);
const IconPin = ({ size = 18, color = '#2E8B7A' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);
const IconFb = ({ size = 18, color = '#2E8B7A' }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

Object.assign(window, {
  Crown, CrownOutline, CrownBullet, ZirobaLogo, ZirobaWordmark, QualitySeal,
  IconPhone, IconWhats, IconMail, IconWeb, IconPin, IconFb,
});
