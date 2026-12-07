function ModuleIllustration({ slug }) {
  if (slug === 'good-touch-bad-touch') {
    return (
      <svg
        viewBox="0 0 320 170"
        className="w-full h-full object-cover"
        role="img"
        aria-label="Personal boundaries and safe support illustration"
      >
        <defs>
          <linearGradient id="mod1Bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5F3FF" />
            <stop offset="100%" stopColor="#EDE9FE" />
          </linearGradient>
        </defs>
        <rect width="320" height="170" fill="url(#mod1Bg)" />
        <circle cx="160" cy="85" r="64" fill="#FFFFFF" opacity="0.75" />
        <circle cx="160" cy="85" r="52" fill="none" stroke="#C4B5FD" strokeWidth="2" strokeDasharray="5 5" />
        {/* Protective Heart & Boundary Ring */}
        <path
          d="M160 44 L198 59 V91 C198 117 180 135 160 144 C140 135 122 117 122 91 V59 L160 44 Z"
          fill="#7C3AED"
        />
        <path
          d="M160 112 C160 112 139 98 139 83 C139 76 144.5 71 151 71 C155.2 71 158.6 73.2 160 76.5 C161.4 73.2 164.8 71 169 71 C175.5 71 181 76 181 83 C181 98 160 112 160 112 Z"
          fill="#FFFFFF"
        />
        <circle cx="88" cy="56" r="14" fill="#DDD6FE" />
        <circle cx="234" cy="116" r="18" fill="#DDD6FE" opacity="0.8" />
        <circle cx="242" cy="48" r="7" fill="#A78BFA" />
      </svg>
    )
  }

  if (slug === 'online-harassment-digital-safety') {
    return (
      <svg
        viewBox="0 0 320 170"
        className="w-full h-full object-cover"
        role="img"
        aria-label="Digital safety shield and device protection illustration"
      >
        <defs>
          <linearGradient id="mod2Bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EDE9FE" />
            <stop offset="100%" stopColor="#F5F3FF" />
          </linearGradient>
        </defs>
        <rect width="320" height="170" fill="url(#mod2Bg)" />
        {/* Tablet / Device */}
        <rect x="76" y="34" width="144" height="98" rx="14" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="2.5" />
        <rect x="92" y="52" width="74" height="10" rx="5" fill="#DDD6FE" />
        <rect x="92" y="70" width="96" height="8" rx="4" fill="#EDE9FE" />
        <rect x="92" y="85" width="66" height="8" rx="4" fill="#EDE9FE" />
        <rect x="92" y="102" width="48" height="14" rx="7" fill="#7C3AED" />
        {/* Floating Security Shield */}
        <path
          d="M214 48 L248 61 V89 C248 112 232 128 214 136 C196 128 180 112 180 89 V61 L214 48 Z"
          fill="#5B21B6"
          stroke="#FFFFFF"
          strokeWidth="4"
        />
        {/* Lock inside Shield */}
        <rect x="203" y="88" width="22" height="17" rx="4" fill="#FFFFFF" />
        <path d="M208 88 V81 C208 77.5 210.7 75 214 75 C217.3 75 220 77.5 220 81 V88" fill="none" stroke="#FFFFFF" strokeWidth="3" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 320 170"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Self-defense awareness and preparedness illustration"
    >
      <defs>
        <linearGradient id="mod3Bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="100%" stopColor="#DDD6FE" />
        </linearGradient>
      </defs>
      <rect width="320" height="170" fill="url(#mod3Bg)" />
      {/* Ripples */}
      <circle cx="160" cy="85" r="68" fill="none" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.8" />
      <circle cx="160" cy="85" r="48" fill="#FFFFFF" opacity="0.85" />
      {/* Empowerment Shield + Bolt */}
      <path
        d="M160 36 L202 53 V88 C202 117 182 137 160 147 C138 137 118 117 118 88 V53 L160 36 Z"
        fill="#6D28D9"
      />
      <path
        d="M164 62 L147 90 H161 L156 116 L175 84 H161 L164 62 Z"
        fill="#FFFFFF"
      />
      <circle cx="74" cy="118" r="12" fill="#C4B5FD" opacity="0.7" />
      <circle cx="246" cy="54" r="14" fill="#C4B5FD" opacity="0.7" />
    </svg>
  )
}

export default ModuleIllustration
