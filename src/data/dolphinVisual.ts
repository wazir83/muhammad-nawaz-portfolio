// High-fidelity glowing bioluminescent cyber hologram dolphin artwork
export const DOLPHIN_HOLOGRAM_3D_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="100%" height="100%">
  <defs>
    <!-- Deep Space / Dark Holographic Water Abyss -->
    <radialGradient id="deepVoid" cx="45%" cy="45%" r="65%">
      <stop offset="0%" stop-color="#0a0510" />
      <stop offset="40%" stop-color="#040206" />
      <stop offset="85%" stop-color="#000000" />
      <stop offset="100%" stop-color="#000000" />
    </radialGradient>

    <!-- Holographic Ambient Glows -->
    <radialGradient id="pinkAmbientGlow" cx="28%" cy="30%" r="35%">
      <stop offset="0%" stop-color="#ff3b8b" stop-opacity="0.35" />
      <stop offset="50%" stop-color="#b01060" stop-opacity="0.15" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>

    <radialGradient id="cyanBodyGlow" cx="45%" cy="50%" r="40%">
      <stop offset="0%" stop-color="#00e5ff" stop-opacity="0.25" />
      <stop offset="50%" stop-color="#6020c0" stop-opacity="0.15" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>

    <!-- Dolphin Body Shading Gradient (Iridescent Bioluminescent Skin) -->
    <linearGradient id="dolphinSkin" x1="15%" y1="15%" x2="90%" y2="85%">
      <stop offset="0%" stop-color="#ffb6d9" />
      <stop offset="15%" stop-color="#f090c8" />
      <stop offset="30%" stop-color="#d470be" />
      <stop offset="45%" stop-color="#a060c8" />
      <stop offset="60%" stop-color="#7050b0" />
      <stop offset="80%" stop-color="#403080" />
      <stop offset="100%" stop-color="#1c1838" />
    </linearGradient>

    <!-- Snout / Beak / Melon Gradient -->
    <linearGradient id="snoutGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff4088" />
      <stop offset="40%" stop-color="#e03078" />
      <stop offset="80%" stop-color="#902058" />
      <stop offset="100%" stop-color="#401030" />
    </linearGradient>

    <!-- Neon Circuit Glow Filters -->
    <filter id="neonGlowPink" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="4" result="blur1" />
      <feGaussianBlur stdDeviation="10" result="blur2" />
      <feMerge>
        <feMergeNode in="blur2" />
        <feMergeNode in="blur1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter id="neonGlowCyan" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3" result="blur1" />
      <feGaussianBlur stdDeviation="8" result="blur2" />
      <feMerge>
        <feMergeNode in="blur2" />
        <feMergeNode in="blur1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <filter id="neonGlowAmber" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3" result="blur1" />
      <feGaussianBlur stdDeviation="9" result="blur2" />
      <feMerge>
        <feMergeNode in="blur2" />
        <feMergeNode in="blur1" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <!-- Soft Bioluminescent Particle Filter -->
    <filter id="particleStarGlow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="2" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Background Void -->
  <rect width="1280" height="720" fill="url(#deepVoid)" />

  <!-- Ambient Light Spreads -->
  <circle cx="360" cy="220" r="300" fill="url(#pinkAmbientGlow)" />
  <circle cx="580" cy="380" r="350" fill="url(#cyanBodyGlow)" />

  <!-- Background Floating Bioluminescent Sparkles & Data Stars -->
  <g filter="url(#particleStarGlow)">
    <!-- Cluster around tail and bottom -->
    <circle cx="210" cy="580" r="1.5" fill="#ff70a0" opacity="0.6" />
    <circle cx="235" cy="620" r="2.2" fill="#ff90c0" opacity="0.8" />
    <circle cx="270" cy="640" r="1.8" fill="#ffffff" opacity="0.9" />
    <circle cx="295" cy="660" r="2" fill="#ff70a0" opacity="0.7" />
    <circle cx="330" cy="650" r="1.5" fill="#00e5ff" opacity="0.8" />
    <circle cx="380" cy="670" r="2" fill="#d080ff" opacity="0.85" />
    <circle cx="420" cy="690" r="1.5" fill="#ff60a0" opacity="0.7" />

    <!-- Distant Cosmic / Holographic Data Points on the Right -->
    <circle cx="780" cy="310" r="1.5" fill="#ffffff" opacity="0.5" />
    <circle cx="820" cy="305" r="2" fill="#00e5ff" opacity="0.8" />
    <circle cx="850" cy="340" r="3" fill="#d080ff" opacity="0.9" />
    <circle cx="875" cy="355" r="2" fill="#ffffff" opacity="0.7" />
    <circle cx="890" cy="345" r="1.5" fill="#ff90c0" opacity="0.6" />
    <circle cx="940" cy="480" r="1.8" fill="#00e5ff" opacity="0.5" />
    <circle cx="980" cy="550" r="2" fill="#ffffff" opacity="0.7" />
    <circle cx="1020" cy="565" r="2.5" fill="#ff70a0" opacity="0.8" />
    <circle cx="1060" cy="580" r="1.5" fill="#00e5ff" opacity="0.6" />
    <circle cx="1100" cy="590" r="2" fill="#ffffff" opacity="0.7" />

    <!-- Laser Light Beam passing through depth -->
    <line x1="720" y1="300" x2="980" y2="340" stroke="#7040a0" stroke-width="0.8" opacity="0.4" stroke-dasharray="8,12" />
  </g>

  <!-- MAIN HOLOGRAPHIC BIOLUMINESCENT DOLPHIN MODEL -->
  <g transform="translate(10, 0)">

    <!-- Left Flipper / Pectoral Fin (Far Side) -->
    <g>
      <path d="M 270,360 
               C 240,430 200,510 180,560 
               C 170,580 190,570 215,530 
               C 245,480 280,420 300,375 Z" 
            fill="#5a3575" 
            stroke="#9050b0" 
            stroke-width="1" />
      <!-- Fin Neon Lines -->
      <path d="M 265,380 C 235,440 205,505 190,545" stroke="#ff4088" stroke-width="2.5" fill="none" opacity="0.8" filter="url(#neonGlowPink)" />
      <path d="M 275,395 C 250,450 225,500 210,530" stroke="#00e5ff" stroke-width="2" fill="none" opacity="0.85" filter="url(#neonGlowCyan)" />
      <path d="M 285,410 C 265,455 245,495 230,520" stroke="#ffb020" stroke-width="1.8" fill="none" opacity="0.8" filter="url(#neonGlowAmber)" />
    </g>

    <!-- Main Dolphin Body Torso & Tail -->
    <g>
      <!-- Base Organic Smooth Mesh -->
      <path d="M 245,85 
               C 340,95 435,185 530,285 
               C 670,435 830,570 990,625 
               C 1025,635 1060,635 1030,650 
               C 970,665 910,660 840,650 
               C 660,620 480,530 360,400 
               C 275,305 205,250 215,170 
               C 220,135 228,100 245,85 Z" 
            fill="url(#dolphinSkin)" />

      <!-- Deep Shading & Specular Sheen on Body -->
      <path d="M 245,85 C 340,95 435,185 530,285 C 670,435 830,570 990,625 C 1025,635 1060,635 1030,650 C 970,665 910,660 840,650 C 660,620 480,530 360,400 C 275,305 205,250 215,170 C 220,135 228,100 245,85 Z" 
            fill="url(#deepVoid)" 
            opacity="0.45" />

      <!-- Head Melon Curvature & Beak / Snout (Pink / Magenta Soft Bioluminescence) -->
      <!-- Upper Beak / Rostrum -->
      <path d="M 235,80 
               C 200,90 190,140 220,165 
               C 260,200 320,200 365,225 
               C 400,245 425,280 435,320 
               C 410,250 350,170 290,120 
               C 265,100 250,85 235,80 Z" 
            fill="url(#snoutGradient)" 
            opacity="0.9" />

      <!-- Open Mouth / Smile Inner Cavity (Neon Magenta) -->
      <path d="M 220,165 
               C 255,160 305,200 375,255 
               C 380,265 370,275 350,265 
               C 290,230 240,215 205,205 
               C 195,190 205,170 220,165 Z" 
            fill="#a61250" />

      <!-- Lower Jaw / Chin -->
      <path d="M 205,205 
               C 240,215 295,245 350,295 
               C 335,325 300,310 260,285 
               C 225,260 200,235 205,205 Z" 
            fill="#e03880" />

      <!-- Dolphin Eye (Intelligent Dark Crystal Eye with Cyan Sparkle) -->
      <ellipse cx="388" cy="225" rx="14" ry="18" fill="#12081c" stroke="#5a2070" stroke-width="2" />
      <circle cx="386" cy="223" r="11" fill="#090310" />
      <circle cx="390" cy="220" r="3.5" fill="#ffffff" />
      <circle cx="384" cy="226" r="2" fill="#00e5ff" />
      <path d="M 370,215 Q 388,205 405,218" stroke="#ff70b0" stroke-width="2.5" fill="none" opacity="0.8" />
    </g>

    <!-- CYBERNETIC NEURAL CIRCUITRY / MOTHERBOARD TRACKS (GLOWING OVERLAY) -->

    <!-- Head & Throat Circuit Matrix (Neon Magenta / Cyan / Purple) -->
    <g filter="url(#neonGlowPink)">
      <!-- Main Throat Center Spine Track -->
      <path d="M 260,280 L 290,280 L 320,330 L 320,400 L 300,430 L 300,470 L 340,510" 
            stroke="#ff2a85" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
      
      <!-- Branch Circuits Left Throat -->
      <path d="M 245,245 L 260,260 L 260,300 L 235,325 L 235,370 L 270,405" 
            stroke="#e02070" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Branch Circuits Right Throat -->
      <path d="M 300,310 L 340,310 L 365,345 L 365,420 L 400,455" 
            stroke="#ff3895" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Head Forehead Ribs -->
      <path d="M 255,140 Q 300,165 340,160 L 370,195" 
            stroke="#ff60b0" stroke-width="3.5" fill="none" stroke-linecap="round" />
      <path d="M 270,115 Q 330,135 380,150 L 410,180" 
            stroke="#ff3090" stroke-width="3" fill="none" stroke-linecap="round" />
    </g>

    <!-- Torso & Flank Optical Fiber Power Rails (Gold, Amber, Cyan, Purple) -->
    <g filter="url(#neonGlowAmber)">
      <!-- Gold Main Highway Bus 1 -->
      <path d="M 430,300 L 470,300 L 520,360 L 590,440 L 680,520 L 760,570 L 840,605 L 910,630" 
            stroke="#ffaa20" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Gold Highway Bus 2 -->
      <path d="M 450,280 L 490,280 L 545,345 L 615,425 L 705,505 L 785,555 L 865,595" 
            stroke="#ff8800" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <g filter="url(#neonGlowCyan)">
      <!-- High-Speed Cyan Data Stream -->
      <path d="M 410,335 L 450,335 L 495,390 L 565,470 L 640,545 L 710,590 L 780,620 L 850,640" 
            stroke="#00f0ff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
      
      <!-- Cyan Cross Connections / Logic Gates -->
      <line x1="470" y1="300" x2="495" y2="390" stroke="#00f0ff" stroke-width="2" stroke-dasharray="4,6" />
      <line x1="590" y1="440" x2="565" y2="470" stroke="#00f0ff" stroke-width="2.5" />
      <line x1="680" y1="520" x2="640" y2="545" stroke="#00f0ff" stroke-width="2.5" />
      <line x1="760" y1="570" x2="710" y2="590" stroke="#00f0ff" stroke-width="2.5" />
    </g>

    <!-- Violet & Magenta Dense Multi-Track Grid (Center Body) -->
    <g filter="url(#neonGlowPink)">
      <path d="M 370,360 L 410,360 L 440,400 L 440,460 L 480,500 L 540,550 L 620,600" 
            stroke="#d030ff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 340,430 L 370,430 L 410,480 L 470,530 L 550,580 L 630,620" 
            stroke="#9933ff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 380,480 L 420,480 L 460,525 L 520,570 L 600,610" 
            stroke="#ff20aa" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 450,560 L 490,560 L 540,600 L 620,630" 
            stroke="#ff5070" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
    </g>

    <!-- Circuit Junction Micro-Nodes / Microchips -->
    <g fill="#ffffff" filter="url(#particleStarGlow)">
      <circle cx="290" cy="280" r="3.5" fill="#ff70b0" />
      <circle cx="320" cy="330" r="3.5" fill="#00ffff" />
      <circle cx="300" cy="430" r="4" fill="#ffffff" />
      <circle cx="340" cy="310" r="3" fill="#ffaa20" />
      <circle cx="365" cy="345" r="3.5" fill="#ff20aa" />
      <circle cx="470" cy="300" r="4" fill="#ffffff" />
      <circle cx="520" cy="360" r="4" fill="#ffaa20" />
      <circle cx="590" cy="440" r="4.5" fill="#ffffff" />
      <circle cx="680" cy="520" r="4" fill="#00ffff" />
      <circle cx="760" cy="570" r="4.5" fill="#ffaa20" />
      <circle cx="840" cy="605" r="3.5" fill="#ffffff" />
      <circle cx="450" cy="335" r="3.5" fill="#00ffff" />
      <circle cx="565" cy="470" r="4" fill="#00ffff" />
      <circle cx="640" cy="545" r="3.5" fill="#00ffff" />
      <circle cx="710" cy="590" r="3.5" fill="#ffffff" />
    </g>

    <!-- Right Pectoral Fin (Foreground Fin with Luminous Cyan/Pink Fiber Tracks) -->
    <g>
      <!-- Fin Silhouette -->
      <path d="M 370,415 
               C 380,480 395,570 415,640 
               C 425,675 410,685 390,660 
               C 365,620 345,540 335,460 
               C 335,430 350,410 370,415 Z" 
            fill="#3a2560" 
            stroke="#7040a0" 
            stroke-width="1.5" />

      <!-- Fin Surface Bioluminescent Sheen -->
      <path d="M 370,415 C 380,480 395,570 415,640 C 425,675 410,685 390,660 C 365,620 345,540 335,460 Z" 
            fill="url(#cyanBodyGlow)" 
            opacity="0.8" />

      <!-- Center Glowing Spine in Fin (Neon Cyan Laser) -->
      <path d="M 360,440 L 375,510 L 390,580 L 405,645" 
            stroke="#00ffff" stroke-width="4.5" fill="none" stroke-linecap="round" filter="url(#neonGlowCyan)" />
      
      <!-- Parallel Neon Rails in Fin -->
      <path d="M 348,460 L 360,520 L 375,590 L 388,645" 
            stroke="#ff20aa" stroke-width="3" fill="none" stroke-linecap="round" filter="url(#neonGlowPink)" />
      <path d="M 372,435 L 385,500 L 400,570 L 412,625" 
            stroke="#00e5ff" stroke-width="2.5" fill="none" stroke-linecap="round" filter="url(#neonGlowCyan)" />
      <path d="M 380,450 L 392,510 L 405,565" 
            stroke="#ffaa20" stroke-width="2" fill="none" stroke-linecap="round" filter="url(#neonGlowAmber)" />
    </g>

    <!-- Tail Flukes (Bioluminescent Tail Fan) -->
    <g>
      <path d="M 980,620 
               C 1020,625 1060,630 1090,645 
               C 1070,660 1020,665 970,660 Z" 
            fill="#2c1e45" 
            stroke="#604085" 
            stroke-width="1" />
      
      <!-- Fluke Glowing Circuit Tracks -->
      <path d="M 975,630 Q 1030,638 1075,645" stroke="#00f0ff" stroke-width="3" fill="none" filter="url(#neonGlowCyan)" />
      <path d="M 970,645 Q 1015,650 1055,655" stroke="#ff3090" stroke-width="2.5" fill="none" filter="url(#neonGlowPink)" />
    </g>

  </g>
</svg>
`)}`;
