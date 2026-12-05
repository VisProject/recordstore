import type { ArtworkVariant } from '../types/store';

interface ProductArtworkProps {
  variant: ArtworkVariant;
  className?: string;
}

export function ProductArtwork({ variant, className = '' }: ProductArtworkProps) {
  switch (variant) {
    case 'ado-keychain':
      return (
        <svg viewBox="0 0 280 220" className={className} aria-hidden="true">
          {/* Left Keychain Front */}
          <g transform="translate(24, 18)">
            <circle cx="54" cy="14" r="10" fill="none" stroke="#dce4ea" strokeWidth="3.5" />
            <rect x="51" y="24" width="6" height="12" rx="2" fill="#cbd5e1" />
            <path
              d="M22,52 C14,42 28,32 42,36 C48,30 62,30 68,36 C82,32 96,42 88,56 L96,120 C98,136 86,154 54,154 C22,154 10,136 12,120 Z"
              fill="#e2edf5"
              fillOpacity="0.92"
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            <rect x="24" y="64" width="34" height="22" rx="11" fill="#0f5c4e" stroke="#ffffff" strokeWidth="1.5" />
            <text x="41" y="78" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="700">
              Seru kan?
            </text>
            {/* Chibi Character Silhouette */}
            <circle cx="67" cy="75" r="17" fill="#182038" />
            <path d="M52,78 C52,60 82,60 82,78 L86,115 L48,115 Z" fill="#1e294a" />
            <circle cx="66" cy="77" r="10" fill="#fde8dd" />
            <path d="M56,74 C59,64 74,64 77,74" fill="#151b30" />
            <circle cx="62" cy="77" r="1.7" fill="#1d4ed8" />
            <circle cx="70" cy="77" r="1.7" fill="#1d4ed8" />
            <text x="54" y="132" textAnchor="middle" fill="#0d4f72" fontSize="11" fontWeight="800" letterSpacing="1">
              JAKARTA
            </text>
            <text x="54" y="144" textAnchor="middle" fill="#0d4f72" fontSize="8.5" fontWeight="700" letterSpacing="1.5">
              2026
            </text>
          </g>
          {/* Right Keychain Back */}
          <g transform="translate(148, 22)">
            <circle cx="52" cy="14" r="10" fill="none" stroke="#dce4ea" strokeWidth="3.5" />
            <rect x="49" y="24" width="6" height="12" rx="2" fill="#cbd5e1" />
            <path
              d="M20,52 C12,42 26,32 40,36 C46,30 60,30 66,36 C80,32 94,42 86,56 L94,120 C96,136 84,154 52,154 C20,154 8,136 10,120 Z"
              fill="url(#silverGrad)"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text
              x="52"
              y="102"
              textAnchor="middle"
              fill="#64748b"
              fontSize="24"
              fontFamily="Georgia, serif"
              fontWeight="700"
            >
              Ado
            </text>
          </g>
          <defs>
            <linearGradient id="silverGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="50%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>
        </svg>
      );

    case 'ado-tee':
      return (
        <svg viewBox="0 0 260 220" className={className} aria-hidden="true">
          <path
            d="M72,28 L100,22 C110,34 150,34 160,22 L188,28 L236,68 L212,102 L186,84 L186,194 L74,194 L74,84 L48,102 L24,68 Z"
            fill="#141820"
            stroke="#2a313d"
            strokeWidth="2"
          />
          {/* Collar */}
          <path d="M100,22 C110,38 150,38 160,22" fill="none" stroke="#2d3645" strokeWidth="4" />
          {/* Chest crest */}
          <circle cx="158" cy="70" r="8" fill="#0f5132" stroke="#22c55e" strokeWidth="1" />
          <path d="M155,70 Q158,64 161,70 Q158,74 155,70" fill="#4ade80" />
          {/* Green Graffiti Ado 5th */}
          <g transform="translate(80, 96) rotate(-14)">
            <text
              x="0"
              y="32"
              fill="#10b981"
              fontSize="44"
              fontFamily="Georgia, serif"
              fontWeight="700"
              fontStyle="italic"
              opacity="0.95"
            >
              Ado
            </text>
            <text x="16" y="72" fill="#059669" fontSize="34" fontWeight="900" letterSpacing="-1">
              5th
            </text>
            <path d="M-4,44 Q42,30 94,48" stroke="#34d399" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'ado-holocard':
      return (
        <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="holoBorder" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbcfe8" />
              <stop offset="30%" stopColor="#fef08a" />
              <stop offset="65%" stopColor="#a7f3d0" />
              <stop offset="100%" stopColor="#bfdbfe" />
            </linearGradient>
          </defs>
          <rect x="44" y="14" width="132" height="192" rx="10" fill="url(#holoBorder)" />
          <rect x="52" y="22" width="116" height="176" rx="6" fill="#0d4a33" stroke="#d1fae5" strokeWidth="1.5" />
          <circle cx="110" cy="48" r="14" fill="#ffffff" />
          <text x="110" y="52" textAnchor="middle" fill="#0d4a33" fontSize="9" fontWeight="800">
            5th
          </text>
          <rect x="64" y="92" width="38" height="22" rx="11" fill="#ffffff" />
          <text x="83" y="106" textAnchor="middle" fill="#0d4a33" fontSize="7.5" fontWeight="800">
            Seru kan?
          </text>
          <circle cx="128" cy="98" r="22" fill="#182038" />
          <path d="M106,104 L150,104 L154,158 L102,158 Z" fill="#1e294a" />
          <circle cx="127" cy="100" r="12" fill="#fde8dd" />
          <text x="110" y="176" textAnchor="middle" fill="#a7f3d0" fontSize="10" fontFamily="Georgia, serif">
            Jakarta 2026
          </text>
        </svg>
      );

    case 'gnr-appetite-lp':
    case 'gnr-greatest-lp':
    case 'gnr-illusion2-lp':
    case 'gnr-7inch':
    case 'olivia-black-lp':
    case 'olivia-pink-7inch':
    case 'reality-vinyl':
    case 'marion-lp': {
      const isPink = variant === 'olivia-pink-7inch';
      const isRuby = variant === 'marion-lp';
      const is7Inch = variant === 'gnr-7inch' || variant === 'olivia-pink-7inch';
      const discColor = isPink ? '#f472b6' : isRuby ? '#be123c' : '#18181b';
      const sleevePalette: Record<string, { bg: string; accent: string; label: string; sub: string }> = {
        'gnr-appetite-lp': { bg: '#161616', accent: '#b91c1c', label: "GUNS N' ROSES", sub: 'APPETITE FOR DESTRUCTION' },
        'gnr-greatest-lp': { bg: '#1f1f23', accent: '#e4e4e7', label: "GUNS N' ROSES", sub: 'GREATEST HITS' },
        'gnr-illusion2-lp': { bg: '#172554', accent: '#60a5fa', label: "GUNS N' ROSES", sub: 'USE YOUR ILLUSION II' },
        'gnr-7inch': { bg: '#2b0f12', accent: '#fca5a5', label: "GUNS N' ROSES", sub: "NOTHIN' / ATLAS" },
        'olivia-black-lp': { bg: '#cad7df', accent: '#1e293b', label: 'olivia rodrigo', sub: 'you seem pretty sad' },
        'olivia-pink-7inch': { bg: '#f5d0e0', accent: '#9d174d', label: 'olivia rodrigo', sub: 'stupid song 7"' },
        'reality-vinyl': { bg: '#111827', accent: '#f59e0b', label: 'REALITY CLUB', sub: 'NEVER GET BETTER' },
        'marion-lp': { bg: '#4c0519', accent: '#fda4af', label: 'MARION JOLA', sub: 'MARION' },
      };
      const meta = sleevePalette[variant];
      return (
        <svg viewBox="0 0 240 220" className={className} aria-hidden="true">
          {/* Peeking Vinyl Disc */}
          <g transform={is7Inch ? 'translate(148, 110)' : 'translate(152, 110)'}>
            <circle r={is7Inch ? 62 : 76} fill={discColor} opacity={isPink ? 0.88 : 1} />
            <circle r={is7Inch ? 50 : 62} fill="none" stroke="#ffffff" strokeOpacity="0.12" strokeWidth="1" />
            <circle r={is7Inch ? 40 : 48} fill="none" stroke="#ffffff" strokeOpacity="0.1" strokeWidth="1" />
            <circle r={is7Inch ? 24 : 26} fill={meta.accent} />
            <circle r="4.5" fill="#ffffff" />
          </g>
          {/* Album Sleeve */}
          <rect x="24" y="28" width="148" height="164" rx="2" fill={meta.bg} stroke="#d4d4d8" strokeWidth="1" />
          <rect x="34" y="38" width="128" height="144" fill="none" stroke={meta.accent} strokeOpacity="0.45" strokeWidth="1" />
          {variant === 'gnr-appetite-lp' && (
            <g transform="translate(98, 110)">
              <rect x="-4" y="-36" width="8" height="72" fill="#b91c1c" />
              <rect x="-36" y="-4" width="72" height="8" fill="#b91c1c" />
              <circle cx="0" cy="0" r="14" fill="#e5e5e5" />
            </g>
          )}
          {variant === 'olivia-black-lp' && (
            <g transform="translate(98, 108)">
              <rect x="-34" y="-38" width="68" height="76" fill="#e8eff3" stroke="#94a3b8" strokeWidth="1" />
              <circle cx="0" cy="-10" r="16" fill="#475569" opacity="0.35" />
              <path d="M-18,22 Q0,2 18,22" fill="#334155" opacity="0.45" />
            </g>
          )}
          <text
            x="98"
            y="58"
            textAnchor="middle"
            fill={variant === 'olivia-black-lp' || variant === 'olivia-pink-7inch' ? '#1e293b' : '#ffffff'}
            fontSize="10"
            fontWeight="700"
            letterSpacing="1.2"
          >
            {meta.label}
          </text>
          <text
            x="98"
            y="174"
            textAnchor="middle"
            fill={variant === 'olivia-black-lp' || variant === 'olivia-pink-7inch' ? '#334155' : '#e4e4e7'}
            fontSize="7.5"
            fontWeight="600"
            letterSpacing="0.8"
          >
            {meta.sub}
          </text>
        </svg>
      );
    }

    case 'gnr-appetite-cd':
    case 'gnr-illusion1-cd':
    case 'keisya-cd': {
      const palette =
        variant === 'gnr-appetite-cd'
          ? { bg: '#18181b', accent: '#dc2626', title: "GUNS N' ROSES", sub: 'APPETITE FOR DESTRUCTION' }
          : variant === 'gnr-illusion1-cd'
            ? { bg: '#9a3412', accent: '#facc15', title: "GUNS N' ROSES", sub: 'USE YOUR ILLUSION I' }
            : { bg: '#881337', accent: '#fecdd3', title: 'KEISYA LEVRONKA', sub: 'LEVRONKA DELUXE' };
      return (
        <svg viewBox="0 0 240 220" className={className} aria-hidden="true">
          {/* CD Disc peeking */}
          <g transform="translate(158, 110)">
            <circle r="58" fill="url(#cdShine)" stroke="#d4d4d8" strokeWidth="1" />
            <circle r="19" fill="#f4f4f5" stroke="#a1a1aa" strokeWidth="1" />
            <circle r="7" fill="#ffffff" stroke="#71717a" strokeWidth="1" />
          </g>
          {/* Jewel Case */}
          <rect x="34" y="38" width="144" height="144" rx="4" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <rect x="34" y="38" width="14" height="144" fill="#e2e8f0" />
          <rect x="52" y="42" width="122" height="136" fill={palette.bg} />
          <rect x="64" y="54" width="98" height="112" fill="none" stroke={palette.accent} strokeWidth="1.5" opacity="0.6" />
          <text x="113" y="96" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800" letterSpacing="1">
            {palette.title}
          </text>
          <text x="113" y="116" textAnchor="middle" fill={palette.accent} fontSize="7.5" fontWeight="700" letterSpacing="0.8">
            {palette.sub}
          </text>
          <defs>
            <linearGradient id="cdShine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e4e4e7" />
              <stop offset="40%" stopColor="#f8fafc" />
              <stop offset="70%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
          </defs>
        </svg>
      );
    }

    case 'olivia-cassette':
      return (
        <svg viewBox="0 0 240 220" className={className} aria-hidden="true">
          <rect x="32" y="54" width="176" height="112" rx="10" fill="#6b8096" stroke="#334155" strokeWidth="2" />
          <rect x="46" y="68" width="148" height="58" rx="4" fill="#edf2f7" />
          <text x="120" y="84" textAnchor="middle" fill="#1e293b" fontSize="8.5" fontWeight="700">
            olivia rodrigo · stupid song
          </text>
          <rect x="64" y="92" width="112" height="24" rx="12" fill="#334155" />
          <circle cx="84" cy="104" r="8" fill="#f8fafc" />
          <circle cx="156" cy="104" r="8" fill="#f8fafc" />
          <polygon points="56,166 72,140 168,140 184,166" fill="#475569" />
          <circle cx="88" cy="154" r="4" fill="#cbd5e1" />
          <circle cx="152" cy="154" r="4" fill="#cbd5e1" />
        </svg>
      );

    case 'olivia-blue-tee':
    case 'olivia-raglan':
      return (
        <svg viewBox="0 0 240 220" className={className} aria-hidden="true">
          <path
            d="M66,28 L94,22 C104,34 136,34 146,22 L174,28 L216,66 L194,98 L170,82 L170,192 L70,192 L70,82 L46,98 L24,66 Z"
            fill="#93b4cf"
            stroke="#6488a8"
            strokeWidth="2"
          />
          <rect x="92" y="66" width="56" height="72" rx="2" fill="#e2ebf2" stroke="#ffffff" strokeWidth="2" strokeDasharray="3 2" />
          <text x="120" y="96" textAnchor="middle" fill="#1e293b" fontSize="8" fontStyle="italic" fontFamily="Georgia, serif">
            you seem
          </text>
          <text x="120" y="108" textAnchor="middle" fill="#1e293b" fontSize="8" fontStyle="italic" fontFamily="Georgia, serif">
            pretty sad
          </text>
          <text x="120" y="124" textAnchor="middle" fill="#475569" fontSize="6.5" fontWeight="700">
            OLIVIA RODRIGO
          </text>
        </svg>
      );

    case 'olivia-hat':
      return (
        <svg viewBox="0 0 240 220" className={className} aria-hidden="true">
          <path d="M52,130 C52,74 188,74 188,130 Z" fill="#6d8399" stroke="#475569" strokeWidth="2" />
          <path d="M40,132 C85,118 175,118 206,142 C160,154 88,154 40,132 Z" fill="#52677d" stroke="#334155" strokeWidth="2" />
          <text x="120" y="108" textAnchor="middle" fill="#f8fafc" fontSize="11" fontFamily="Georgia, serif" fontStyle="italic">
            girl in love
          </text>
        </svg>
      );

    case 'olivia-tote':
      return (
        <svg viewBox="0 0 240 220" className={className} aria-hidden="true">
          <path d="M88,74 C88,30 152,30 152,74" fill="none" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
          <rect x="58" y="72" width="124" height="122" rx="4" fill="#d9e3ea" stroke="#94a3b8" strokeWidth="2" />
          <text x="120" y="114" textAnchor="middle" fill="#1e293b" fontSize="9.5" fontFamily="Georgia, serif" fontStyle="italic">
            you seem pretty sad
          </text>
          <text x="120" y="128" textAnchor="middle" fill="#1e293b" fontSize="9.5" fontFamily="Georgia, serif" fontStyle="italic">
            for a girl so in love
          </text>
          {/* Charms */}
          <circle cx="88" cy="156" r="10" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />
          <path d="M120,148 L126,162 L114,162 Z" fill="#f472b6" />
          <circle cx="152" cy="156" r="9" fill="#93c5fd" stroke="#475569" strokeWidth="1.5" />
        </svg>
      );

    case 'lyodra-boxset':
    case 'tiara-boxset':
    case 'ziva-boxset': {
      const boxStyles: Record<string, { main: string; trim: string; name: string; sub: string }> = {
        'lyodra-boxset': { main: '#2e1065', trim: '#c4b5fd', name: 'LYODRA', sub: 'MELANGKAH SIGNED BOXSET' },
        'tiara-boxset': { main: '#831843', trim: '#fbcfe8', name: 'TIARA ANDINI', sub: 'ARTI SEMESTINYA CINTA' },
        'ziva-boxset': { main: '#134e4a', trim: '#99f6e4', name: 'ZIVA', sub: 'MAGNOLYA BOXSET' },
      };
      const st = boxStyles[variant];
      return (
        <svg viewBox="0 0 240 220" className={className} aria-hidden="true">
          <polygon points="48,54 166,42 192,62 192,182 74,194 48,174" fill={st.main} stroke={st.trim} strokeWidth="2" />
          <rect x="48" y="54" width="118" height="140" fill={st.main} stroke={st.trim} strokeWidth="1.5" />
          <rect x="60" y="66" width="94" height="116" fill="none" stroke={st.trim} strokeOpacity="0.6" strokeWidth="1" />
          <text x="107" y="114" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="800" letterSpacing="1.4">
            {st.name}
          </text>
          <text x="107" y="134" textAnchor="middle" fill={st.trim} fontSize="7" fontWeight="600" letterSpacing="0.8">
            {st.sub}
          </text>
        </svg>
      );
    }

    case 'jkt48-lightstick':
    default:
      return (
        <svg viewBox="0 0 240 220" className={className} aria-hidden="true">
          <rect x="106" y="116" width="28" height="72" rx="6" fill="#dc2626" stroke="#991b1b" strokeWidth="2" />
          <rect x="102" y="34" width="36" height="84" rx="14" fill="#fee2e2" stroke="#ef4444" strokeWidth="2" />
          <text x="120" y="82" textAnchor="middle" fill="#dc2626" fontSize="11" fontWeight="900">
            JKT48
          </text>
          <circle cx="120" cy="144" r="5" fill="#ffffff" />
        </svg>
      );
  }
}
