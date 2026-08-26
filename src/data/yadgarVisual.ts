// High-fidelity SVG recreation of the official Yadgar-e-Fatah 79th Independence Day Projection Mapping
export const YADGAR_E_FATAH_PROJECTION_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1500" width="100%" height="100%">
  <defs>
    <!-- Background Gradient (Deep Night Sky) -->
    <linearGradient id="nightSky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#05070a" />
      <stop offset="40%" stop-color="#0a1017" />
      <stop offset="85%" stop-color="#06080c" />
      <stop offset="100%" stop-color="#030406" />
    </linearGradient>

    <!-- Green Cosmic Projection Glow -->
    <radialGradient id="greenProjectionGlow" cx="50%" cy="45%" r="45%">
      <stop offset="0%" stop-color="#00ff88" stop-opacity="0.4" />
      <stop offset="35%" stop-color="#058045" stop-opacity="0.25" />
      <stop offset="70%" stop-color="#023b1f" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>

    <!-- Monument Stone Material -->
    <linearGradient id="monumentStone" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#2a1f1b" />
      <stop offset="15%" stop-color="#3d2c26" />
      <stop offset="50%" stop-color="#4a352e" />
      <stop offset="85%" stop-color="#3d2c26" />
      <stop offset="100%" stop-color="#2a1f1b" />
    </linearGradient>

    <!-- Gold Calligraphy Glow -->
    <filter id="goldGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="8" result="blur1" />
      <feGaussianBlur stdDeviation="16" result="blur2" />
      <feMerge>
        <feMergeNode in="blur2" />
        <feMergeNode in="blur1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <linearGradient id="goldTextGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fff8d6" />
      <stop offset="30%" stop-color="#ffd700" />
      <stop offset="70%" stop-color="#e6a100" />
      <stop offset="100%" stop-color="#996300" />
    </linearGradient>

    <!-- Projector Beams -->
    <linearGradient id="beamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#00ffaa" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#00ffaa" stop-opacity="0" />
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="1500" fill="url(#nightSky)" />

  <!-- Stars / Ambient Speckles -->
  <g opacity="0.4">
    <circle cx="150" cy="120" r="1.5" fill="#fff" />
    <circle cx="280" cy="80" r="1" fill="#fff" />
    <circle cx="890" cy="110" r="1.5" fill="#fff" />
    <circle cx="1020" cy="95" r="1" fill="#fff" />
    <circle cx="650" cy="60" r="1.2" fill="#fff" />
  </g>

  <!-- Main Yadgar-e-Fatah Monument Structure -->
  <g transform="translate(0, 80)">
    <!-- Side Wing Pillars (Left Steps) -->
    <rect x="70" y="460" width="45" height="230" fill="#221815" stroke="#332420" stroke-width="2" />
    <rect x="115" y="430" width="50" height="260" fill="#2c1f1a" stroke="#3d2b24" stroke-width="2" />
    <rect x="165" y="400" width="60" height="290" fill="#352620" stroke="#4a342c" stroke-width="2" />

    <!-- Side Wing Pillars (Right Steps) -->
    <rect x="1085" y="460" width="45" height="230" fill="#221815" stroke="#332420" stroke-width="2" />
    <rect x="1035" y="430" width="50" height="260" fill="#2c1f1a" stroke="#3d2b24" stroke-width="2" />
    <rect x="975" y="400" width="60" height="290" fill="#352620" stroke="#4a342c" stroke-width="2" />

    <!-- Central Grand Curved Monument Body -->
    <path d="M 225,270 Q 600,240 975,270 L 975,700 Q 600,680 225,700 Z" fill="url(#monumentStone)" stroke="#523930" stroke-width="3" />

    <!-- Cornice / Top Entablature Layer -->
    <path d="M 215,260 Q 600,230 985,260 L 980,285 Q 600,255 220,285 Z" fill="#5a3e35" stroke="#6b4a3f" stroke-width="2" />
    <path d="M 225,245 Q 600,215 975,245 L 975,260 Q 600,230 225,260 Z" fill="#66463c" />

    <!-- Atmospheric Projection Green Nebula Glow on Facade -->
    <ellipse cx="600" cy="460" rx="380" ry="220" fill="url(#greenProjectionGlow)" />

    <!-- Monument Arches / Openings (5 Classical Arches) -->
    <!-- Arch 1 -->
    <g fill="#120c0a" stroke="#1f1411" stroke-width="3">
      <path d="M 285,420 A 40,40 0 0,1 365,420 L 365,690 L 285,690 Z" />
      <path d="M 405,420 A 40,40 0 0,1 485,420 L 485,690 L 405,690 Z" />
      <path d="M 525,420 A 40,40 0 0,1 605,420 L 605,690 L 525,690 Z" />
      <path d="M 645,420 A 40,40 0 0,1 725,420 L 725,690 L 645,690 Z" />
      <path d="M 765,420 A 40,40 0 0,1 845,420 L 845,690 L 765,690 Z" />
    </g>

    <!-- Arch Decorative Teeth / Crenellation Highlights -->
    <g fill="#4d352c" opacity="0.7">
      <rect x="280" y="420" width="10" height="260" />
      <rect x="360" y="420" width="10" height="260" />
      <rect x="400" y="420" width="10" height="260" />
      <rect x="480" y="420" width="10" height="260" />
      <rect x="520" y="420" width="10" height="260" />
      <rect x="600" y="420" width="10" height="260" />
      <rect x="640" y="420" width="10" height="260" />
      <rect x="720" y="420" width="10" height="260" />
      <rect x="760" y="420" width="10" height="260" />
      <rect x="840" y="420" width="10" height="260" />
    </g>

    <!-- Glowing Golden Calligraphy Projection: "ہم ہیں بنیان مرصوص" -->
    <!-- Backing Glow Layer -->
    <ellipse cx="600" cy="345" rx="320" ry="70" fill="#ffd700" opacity="0.25" filter="url(#goldGlow)" />
    
    <g filter="url(#goldGlow)">
      <!-- Stylized Calligraphic Text -->
      <text x="600" y="375" text-anchor="middle" font-family="'Noto Nastaliq Urdu', 'Scheherazade New', 'Amiri', serif" font-size="82" font-weight="bold" fill="url(#goldTextGrad)" letter-spacing="4">
        ہم ہیں بُنیَانٌ مَّرْصُوْصٌ
      </text>
    </g>

    <!-- Projected National Monuments Skyline (White Silhouette Ribbon Projection across Bottom Facade) -->
    <g fill="#ffffff" filter="drop-shadow(0 0 12px rgba(255,255,255,0.85))">
      <!-- Bab-e-Khyber (Left) -->
      <path d="M 120,685 L 120,620 L 135,605 L 150,620 L 150,685 L 140,685 L 140,635 L 130,635 L 130,685 Z" />
      <rect x="110" y="640" width="48" height="6" />

      <!-- Quaid-e-Azam Mazar (Tomb dome) -->
      <path d="M 180,685 L 180,635 Q 230,590 280,635 L 280,685 L 260,685 L 260,645 Q 230,620 200,645 L 200,685 Z" />

      <!-- Ziarat Residency / Heritage Pavilion -->
      <polygon points="310,685 310,640 345,615 380,640 380,685 365,685 365,650 325,650 325,685" />
      <circle cx="345" cy="605" r="4" />

      <!-- Badshahi Mosque Domes & Minarets -->
      <rect x="405" y="615" width="10" height="70" />
      <polygon points="405,615 410,595 415,615" />
      <path d="M 425,685 L 425,640 Q 465,605 505,640 L 505,685 Z" />
      <rect x="515" y="615" width="10" height="70" />
      <polygon points="515,615 520,595 525,615" />

      <!-- Faisal Mosque (Distinctive Tent Architecture & Sharp Minarets) -->
      <polygon points="555,685 625,585 695,685" fill="#f8fafc" />
      <!-- Faisal Minarets -->
      <polygon points="545,685 548,565 553,565 556,685" />
      <polygon points="695,685 698,565 703,565 706,685" />

      <!-- Minar-e-Pakistan (Towering Monument) -->
      <path d="M 735,685 L 742,555 L 746,545 L 748,555 L 755,685 Z" fill="#ffffff" />
      <circle cx="745" cy="540" r="3.5" />
      <rect x="732" y="670" width="26" height="5" />

      <!-- Allama Iqbal Tomb / Monument -->
      <rect x="780" y="630" width="35" height="55" />
      <polygon points="780,630 797.5,608 815,630" />

      <!-- Pakistan Monument Islamabad (Flower Petal Structure) -->
      <path d="M 835,685 Q 855,615 885,615 Q 870,655 885,685 Z" />
      <path d="M 935,685 Q 915,615 885,615 Q 900,655 885,685 Z" />
      <circle cx="885" cy="655" r="7" />

      <!-- Khyber Gateway / Frontier Pillars (Right Wing) -->
      <rect x="955" y="625" width="14" height="60" />
      <polygon points="955,625 962,605 969,625" />
      <rect x="990" y="640" width="14" height="45" />
    </g>

    <!-- Stage Floor Ground & Ground Lighting Grid -->
    <rect x="0" y="695" width="1200" height="30" fill="#090a0d" />
    <g fill="#00ffaa" opacity="0.6">
      <circle cx="180" cy="705" r="3" />
      <circle cx="280" cy="705" r="3" />
      <circle cx="380" cy="705" r="3" />
      <circle cx="480" cy="705" r="3" />
      <circle cx="580" cy="705" r="3" />
      <circle cx="680" cy="705" r="3" />
      <circle cx="780" cy="705" r="3" />
      <circle cx="880" cy="705" r="3" />
      <circle cx="980" cy="705" r="3" />
    </g>
  </g>

  <!-- Audience Silhouettes & Event Staging in Foreground -->
  <g fill="#040507" opacity="0.95">
    <ellipse cx="600" cy="1080" rx="650" ry="240" />
    <!-- Crowd silhouettes -->
    <circle cx="150" cy="850" r="14" />
    <rect x="135" y="864" width="30" height="50" rx="10" />
    <circle cx="210" cy="845" r="13" />
    <rect x="198" y="858" width="24" height="60" rx="8" />
    <circle cx="320" cy="840" r="15" />
    <rect x="305" y="855" width="30" height="60" rx="10" />
    <circle cx="450" cy="848" r="12" />
    <rect x="438" y="860" width="24" height="55" rx="8" />
    <circle cx="580" cy="842" r="14" />
    <rect x="566" y="856" width="28" height="60" rx="9" />
    <circle cx="720" cy="846" r="13" />
    <rect x="708" y="859" width="24" height="55" rx="8" />
    <circle cx="860" cy="842" r="15" />
    <rect x="845" y="857" width="30" height="60" rx="10" />
    <circle cx="980" cy="850" r="13" />
    <rect x="968" y="863" width="24" height="55" rx="8" />
    <circle cx="1060" cy="845" r="14" />
    <rect x="1046" y="859" width="28" height="60" rx="9" />
  </g>

  <!-- Bottom Branding Typography Section (Exact match to official artwork) -->
  <g transform="translate(60, 1260)">
    <!-- Eyebrow -->
    <text x="0" y="0" font-family="'Plus Jakarta Sans', 'Inter', sans-serif" font-size="22" font-weight="700" fill="#cbd5e1" letter-spacing="2">
      PAKISTAN'S 79TH INDEPENDENCE DAY CELEBRATIONS AT
    </text>

    <!-- Main Title -->
    <text x="0" y="65" font-family="'Space Grotesk', 'Impact', sans-serif" font-size="68" font-weight="900" fill="#ffffff" letter-spacing="1">
      YADGAR-E-FATAH
    </text>

    <!-- Subtitle -->
    <text x="0" y="115" font-family="'Plus Jakarta Sans', 'Inter', sans-serif" font-size="24" font-weight="800" fill="#ffffff" letter-spacing="3">
      IN THE HONOUR OF MARKA-E-HAQ
    </text>

    <!-- Executed By -->
    <text x="0" y="155" font-family="'Plus Jakarta Sans', 'Inter', sans-serif" font-size="18" font-weight="700" fill="#94a3b8" letter-spacing="4">
      EXECUTED BY <tspan fill="#ffffff" font-weight="900">3COM</tspan>
    </text>
  </g>
</svg>
`)}`;
