// High-fidelity vector artwork of Muhammad Nawaz's official portrait
export const NAWAZ_PORTRAIT_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1150" width="100%" height="100%">
  <defs>
    <!-- Background Studio Charcoal Gradient -->
    <radialGradient id="studioBackdrop" cx="50%" cy="38%" r="65%">
      <stop offset="0%" stop-color="#241e1d" />
      <stop offset="35%" stop-color="#181413" />
      <stop offset="75%" stop-color="#0e0b0a" />
      <stop offset="100%" stop-color="#050404" />
    </radialGradient>

    <!-- Red Studio Rim Lighting Glow (Left Arm / Lapel from camera perspective = Right side of image) -->
    <radialGradient id="redRimGlow" cx="80%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#C00000" stop-opacity="0.45" />
      <stop offset="40%" stop-color="#800000" stop-opacity="0.2" />
      <stop offset="80%" stop-color="#300000" stop-opacity="0.05" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>

    <!-- Left Ambient Red Reflection -->
    <radialGradient id="leftRedGlow" cx="15%" cy="65%" r="45%">
      <stop offset="0%" stop-color="#900000" stop-opacity="0.3" />
      <stop offset="50%" stop-color="#400000" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>

    <!-- Suit Fabric Texture Gradient (Grey / Charcoal Tailored Wool) -->
    <linearGradient id="suitFabric" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#453e3b" />
      <stop offset="25%" stop-color="#5a524e" />
      <stop offset="50%" stop-color="#6e6560" />
      <stop offset="75%" stop-color="#554d49" />
      <stop offset="100%" stop-color="#403936" />
    </linearGradient>

    <!-- Suit Right Arm with Crimson Rim Light Reflection -->
    <linearGradient id="suitRightArmGlow" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#4a423f" />
      <stop offset="50%" stop-color="#604f4c" />
      <stop offset="80%" stop-color="#993333" />
      <stop offset="95%" stop-color="#c92a2a" />
      <stop offset="100%" stop-color="#e03e3e" />
    </linearGradient>

    <!-- Face Skin Tone Gradient -->
    <linearGradient id="skinTone" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#c99575" />
      <stop offset="35%" stop-color="#e3b494" />
      <stop offset="65%" stop-color="#d6a180" />
      <stop offset="90%" stop-color="#ba7b59" />
      <stop offset="100%" stop-color="#b05d4b" />
    </linearGradient>

    <!-- Hair & Beard Gradient -->
    <linearGradient id="hairGradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#141110" />
      <stop offset="70%" stop-color="#1d1715" />
      <stop offset="100%" stop-color="#241b18" />
    </linearGradient>

    <!-- Soft Vignette Shadow -->
    <filter id="portraitDropShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="20" stdDeviation="35" flood-color="#000000" flood-opacity="0.9" />
    </filter>

    <!-- HUD Glow Filter -->
    <filter id="hudRedGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="4" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Background Canvas -->
  <rect width="900" height="1150" fill="url(#studioBackdrop)" />

  <!-- Studio Ambient Red Rim Lighting Atmosphere -->
  <ellipse cx="680" cy="580" rx="350" ry="420" fill="url(#redRimGlow)" />
  <ellipse cx="150" cy="720" rx="250" ry="320" fill="url(#leftRedGlow)" />

  <!-- Technical Background Grid -->
  <g opacity="0.04">
    <line x1="0" y1="200" x2="900" y2="200" stroke="#ffffff" stroke-width="1" />
    <line x1="0" y1="400" x2="900" y2="400" stroke="#ffffff" stroke-width="1" />
    <line x1="0" y1="600" x2="900" y2="600" stroke="#ffffff" stroke-width="1" />
    <line x1="0" y1="800" x2="900" y2="800" stroke="#ffffff" stroke-width="1" />
    <line x1="0" y1="1000" x2="900" y2="1000" stroke="#ffffff" stroke-width="1" />
    <line x1="225" y1="0" x2="225" y2="1150" stroke="#ffffff" stroke-width="1" />
    <line x1="450" y1="0" x2="450" y2="1150" stroke="#ffffff" stroke-width="1" />
    <line x1="675" y1="0" x2="675" y2="1150" stroke="#ffffff" stroke-width="1" />
  </g>

  <!-- MAIN FIGURE (MUHAMMAD NAWAZ) -->
  <g filter="url(#portraitDropShadow)">

    <!-- Trousers / Lower Body Base -->
    <path d="M 290,980 L 310,1150 L 590,1150 L 610,980 Z" fill="#262220" />
    <line x1="450" y1="1000" x2="450" y2="1150" stroke="#161312" stroke-width="2" />

    <!-- Left Arm & Sleeve (Model's Right, Image Left) -->
    <path d="M 245,410 
             C 215,480 200,620 215,840 
             C 220,890 235,930 280,940 
             L 330,850 
             L 330,620 
             C 320,530 340,460 370,410 
             Z" 
          fill="#443d3a" 
          stroke="#2d2826" 
          stroke-width="1.5" />
    <!-- Left Hand in Pocket fold -->
    <path d="M 235,840 Q 255,930 295,935 L 320,890 Q 280,875 255,830 Z" fill="#36302e" />

    <!-- Right Arm & Sleeve with Red Rim Light (Model's Left, Image Right) -->
    <path d="M 545,410 
             C 575,460 595,530 585,620 
             L 585,850 
             L 635,940 
             C 675,930 695,890 700,840 
             C 715,620 700,480 670,410 
             Z" 
          fill="url(#suitRightArmGlow)" 
          stroke="#3d2222" 
          stroke-width="1.5" />
    <!-- Right Hand in Pocket fold -->
    <path d="M 680,840 Q 660,930 620,935 L 595,890 Q 635,875 660,830 Z" fill="#442a28" />

    <!-- Inner Black Crewneck T-Shirt -->
    <path d="M 375,390 
             C 410,430 490,430 525,390 
             L 535,860 
             L 365,860 
             Z" 
          fill="#110f0e" />
    <path d="M 390,380 Q 450,420 510,380" stroke="#1f1c1a" stroke-width="8" fill="none" />

    <!-- Main Blazer Torso & Lapels -->
    <!-- Left Blazer Flank -->
    <path d="M 285,400 
             L 370,400 
             L 425,750 
             L 300,880 
             C 275,820 270,680 285,400 Z" 
          fill="url(#suitFabric)" />

    <!-- Right Blazer Flank (with Red Ambient Shadowing) -->
    <path d="M 630,400 
             L 545,400 
             L 490,750 
             L 615,880 
             C 640,820 645,680 630,400 Z" 
          fill="#5a4c49" />

    <!-- Left Notched Lapel -->
    <path d="M 370,400 
             L 355,520 
             L 395,505 
             L 435,760 
             L 400,760 
             L 330,480 
             L 370,400 Z" 
          fill="#6b625d" 
          stroke="#2b2624" 
          stroke-width="1" />

    <!-- Right Notched Lapel (Lit with Red/Amber Rim Light) -->
    <path d="M 545,400 
             L 560,520 
             L 520,505 
             L 480,760 
             L 515,760 
             L 585,480 
             L 545,400 Z" 
          fill="#785a54" 
          stroke="#422522" 
          stroke-width="1" />

    <!-- Chest Welt Pocket (Left Chest) -->
    <line x1="365" y1="500" x2="415" y2="495" stroke="#3d3734" stroke-width="4" />
    <line x1="365" y1="500" x2="415" y2="495" stroke="#7a706b" stroke-width="1.5" />

    <!-- Lower Flap Pockets -->
    <!-- Left Pocket -->
    <path d="M 305,745 L 365,745 L 365,775 L 305,775 Z" fill="#4d4542" stroke="#36302e" stroke-width="1.5" />
    <!-- Right Pocket -->
    <path d="M 550,745 L 610,745 L 610,775 L 550,775 Z" fill="#544340" stroke="#3d2a28" stroke-width="1.5" />

    <!-- Blazer Single Center Button & Stitching -->
    <circle cx="452" cy="740" r="5" fill="#181514" stroke="#4d4542" stroke-width="2" />
    <circle cx="452" cy="650" r="4.5" fill="#181514" stroke="#4d4542" stroke-width="2" />

    <!-- Neck Structure -->
    <path d="M 405,330 L 405,395 Q 450,425 495,395 L 495,330 Z" fill="#bf8c6d" />
    <path d="M 410,365 Q 450,395 490,365 L 490,395 Q 450,425 410,395 Z" fill="#a67355" opacity="0.6" />
    <!-- Adam's Apple & Tendon Shading -->
    <path d="M 445,345 Q 450,360 455,345" stroke="#8c583c" stroke-width="2" fill="none" />

    <!-- HEAD & FACIAL FEATURES -->
    <!-- Head Base Oval / Jawline -->
    <path d="M 365,225 
             C 360,330 400,375 450,375 
             C 500,375 540,330 535,225 
             C 535,140 500,105 450,105 
             C 400,105 365,140 365,225 Z" 
          fill="url(#skinTone)" 
          stroke="#422218" 
          stroke-width="1" />

    <!-- Ears -->
    <!-- Left Ear -->
    <path d="M 370,225 C 355,230 355,275 372,280 Z" fill="#c48e6e" stroke="#8a573b" stroke-width="1" />
    <!-- Right Ear (Lit with Red Rim) -->
    <path d="M 530,225 C 545,230 545,275 528,280 Z" fill="#cf7e69" stroke="#94362b" stroke-width="1" />

    <!-- Full Styled Dark Beard & Mustache -->
    <!-- Full Beard Stipple Base -->
    <path d="M 370,240 
             C 370,320 405,372 450,372 
             C 495,372 530,320 530,240 
             C 525,275 510,305 480,315 
             C 465,320 435,320 420,315 
             C 390,305 375,275 370,240 Z" 
          fill="#161211" />
    
    <!-- Mustache -->
    <path d="M 405,295 Q 450,305 495,295 Q 475,320 450,320 Q 425,320 405,295 Z" fill="#14100f" />
    <!-- Soul Patch Under Lower Lip -->
    <path d="M 440,322 L 460,322 L 455,338 L 445,338 Z" fill="#14100f" />

    <!-- Lips -->
    <path d="M 425,302 Q 450,310 475,302" stroke="#9e5749" stroke-width="2.5" fill="none" />
    <path d="M 430,310 Q 450,316 470,310" stroke="#7a3e33" stroke-width="2" fill="none" />

    <!-- Nose Structure -->
    <path d="M 445,190 L 442,265 L 434,272 Q 450,280 466,272 L 458,265 L 455,190" fill="#c99171" />
    <!-- Nostrils -->
    <ellipse cx="438" cy="272" rx="3.5" ry="2" fill="#522b1e" />
    <ellipse cx="462" cy="272" rx="3.5" ry="2" fill="#522b1e" />
    <path d="M 434,270 Q 450,277 466,270" stroke="#9e6349" stroke-width="1.5" fill="none" />

    <!-- Eyes & Expressive Brow -->
    <!-- Left Eyebrow -->
    <path d="M 390,195 Q 415,182 435,192" stroke="#14100f" stroke-width="7" stroke-linecap="round" fill="none" />
    <!-- Right Eyebrow -->
    <path d="M 465,192 Q 485,182 510,195" stroke="#14100f" stroke-width="7" stroke-linecap="round" fill="none" />

    <!-- Left Eye -->
    <ellipse cx="414" cy="214" rx="15" ry="8" fill="#ffffff" />
    <circle cx="415" cy="214" r="7" fill="#2b1a15" />
    <circle cx="415" cy="214" r="3.5" fill="#0d0908" />
    <circle cx="417" cy="212" r="2" fill="#ffffff" />
    <path d="M 398,212 Q 414,204 430,212" stroke="#211511" stroke-width="2" fill="none" />

    <!-- Right Eye -->
    <ellipse cx="486" cy="214" rx="15" ry="8" fill="#ffffff" />
    <circle cx="485" cy="214" r="7" fill="#2b1a15" />
    <circle cx="485" cy="214" r="3.5" fill="#0d0908" />
    <circle cx="487" cy="212" r="2" fill="#ffffff" />
    <path d="M 470,212 Q 486,204 502,212" stroke="#211511" stroke-width="2" fill="none" />

    <!-- Thick Textured Dark Hair (Styled Quiff Cut) -->
    <path d="M 360,210 
             C 350,135 390,75 450,75 
             C 510,75 550,135 540,210 
             C 530,150 500,125 450,125 
             C 400,125 370,150 360,210 Z" 
          fill="url(#hairGradient)" />
    <!-- Front Hair Bangs/Volume -->
    <path d="M 365,180 
             C 375,130 420,110 460,110 
             C 500,110 535,135 535,180 
             C 515,140 480,130 445,135 
             C 410,140 380,155 365,180 Z" 
          fill="#110d0c" />
    <!-- Hair Highlights -->
    <path d="M 395,115 Q 450,95 505,115" stroke="#382924" stroke-width="3" fill="none" opacity="0.6" />

    <!-- Red Rim Light Highlight Stroke along Head/Neck/Ear Edge -->
    <path d="M 525,125 Q 545,185 538,245 L 542,280 Q 530,345 495,385" stroke="#e63939" stroke-width="3.5" fill="none" opacity="0.85" filter="url(#hudRedGlow)" />
  </g>

  <!-- HUD INTERACTIVE GRAPHICS & OVERLAYS (Exact match to artwork) -->

  <!-- 1. Top Left: Official Photoshop (Ps) Icon -->
  <g transform="translate(45, 45)">
    <rect x="0" y="0" width="80" height="80" rx="16" fill="#001e36" stroke="#31a8ff" stroke-width="3" />
    <text x="40" y="54" font-family="'Plus Jakarta Sans', 'Inter', sans-serif" font-size="44" font-weight="900" fill="#31a8ff" text-anchor="middle" letter-spacing="-1">Ps</text>
  </g>

  <!-- 2. Top Right: Geometric 8-Point Compass Star -->
  <g transform="translate(815, 65)">
    <polygon points="0,-30 8,-8 30,0 8,8 0,30 -8,8 -30,0 -8,-8" fill="none" stroke="#ffffff" stroke-width="1.8" opacity="0.75" />
    <polygon points="0,-18 5,-5 18,0 5,5 0,18 -5,5 -18,0 -5,-5" fill="none" stroke="#C00000" stroke-width="1.2" opacity="0.9" />
    <circle cx="0" cy="0" r="4" fill="#C00000" />
  </g>

  <!-- 3. Minimal HUD Crosshairs (+) surrounding figure -->
  <g fill="#ffffff" opacity="0.55" font-family="'JetBrains Mono', monospace" font-size="20">
    <circle cx="230" cy="315" r="26" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.35" />
    <text x="230" y="322" text-anchor="middle">+</text>

    <circle cx="670" cy="270" r="26" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.35" />
    <text x="670" y="277" text-anchor="middle">+</text>

    <circle cx="308" cy="455" r="22" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.35" />
    <text x="308" y="462" text-anchor="middle">+</text>

    <circle cx="608" cy="405" r="26" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.35" />
    <text x="608" y="412" text-anchor="middle">+</text>

    <circle cx="140" cy="855" r="22" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.35" />
    <text x="140" y="862" text-anchor="middle">+</text>
  </g>

  <!-- 4. Left Side Blurred / Focused Typography Excerpt -->
  <g transform="translate(40, 570)">
    <text x="0" y="0" font-family="'Plus Jakarta Sans', sans-serif" font-size="15" font-weight="600" fill="#ffffff" opacity="0.65" width="200">
      <tspan x="0" dy="0">I design and build dynamic,</tspan>
      <tspan x="0" dy="22">user-focused 2D motion</tspan>
      <tspan x="0" dy="22">systems with narrative power.</tspan>
      <tspan x="0" dy="22">Passionate about clean keyframes,</tspan>
      <tspan x="0" dy="22">smooth eases, and impact.</tspan>
    </text>
  </g>

  <!-- 5. Right Side Vertical Icon Dock (Nodes, Profile, Layers) -->
  <g transform="translate(790, 420)">
    <!-- Item 1: Node Network -->
    <g transform="translate(0, 0)">
      <circle cx="35" cy="35" r="7" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.8" />
      <circle cx="12" cy="18" r="5" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.8" />
      <circle cx="12" cy="52" r="5" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.8" />
      <circle cx="58" cy="18" r="5" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.8" />
      <circle cx="58" cy="52" r="5" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.8" />
      <line x1="16" y1="21" x2="30" y2="31" stroke="#ffffff" stroke-width="2" opacity="0.8" />
      <line x1="16" y1="49" x2="30" y2="39" stroke="#ffffff" stroke-width="2" opacity="0.8" />
      <line x1="54" y1="21" x2="40" y2="31" stroke="#ffffff" stroke-width="2" opacity="0.8" />
      <line x1="54" y1="49" x2="40" y2="39" stroke="#ffffff" stroke-width="2" opacity="0.8" />
      <text x="68" y="10" font-family="'JetBrains Mono', monospace" font-size="16" fill="#ffffff" opacity="0.5">+</text>
    </g>

    <line x1="0" y1="90" x2="80" y2="90" stroke="#ffffff" stroke-width="1" opacity="0.2" />

    <!-- Item 2: User Checkmark Badge -->
    <g transform="translate(0, 110)">
      <circle cx="28" cy="20" r="12" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.8" />
      <path d="M 10,48 C 10,38 22,34 32,34" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.8" />
      <!-- Checkmark Circle -->
      <circle cx="52" cy="40" r="14" fill="none" stroke="#ffffff" stroke-width="2.5" opacity="0.8" />
      <path d="M 46,40 L 50,44 L 58,35" fill="none" stroke="#C00000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <text x="68" y="15" font-family="'JetBrains Mono', monospace" font-size="16" fill="#ffffff" opacity="0.5">+</text>
    </g>

    <line x1="0" y1="200" x2="80" y2="200" stroke="#ffffff" stroke-width="1" opacity="0.2" />

    <!-- Item 3: Stacked Timeline Layer Bars -->
    <g transform="translate(0, 225)">
      <rect x="12" y="10" width="45" height="5" rx="2.5" fill="#ffffff" opacity="0.8" />
      <rect x="12" y="24" width="60" height="5" rx="2.5" fill="#ffffff" opacity="0.8" />
      <rect x="12" y="38" width="60" height="5" rx="2.5" fill="#ffffff" opacity="0.8" />
      <rect x="12" y="52" width="38" height="5" rx="2.5" fill="#ffffff" opacity="0.8" />
      <text x="68" y="15" font-family="'JetBrains Mono', monospace" font-size="16" fill="#ffffff" opacity="0.5">+</text>
    </g>
  </g>

  <!-- 6. Bottom Technical Tracker Timeline Bars -->
  <g transform="translate(40, 1030)">
    <!-- Container Bar 1 -->
    <rect x="0" y="0" width="820" height="48" rx="4" fill="#0d0b0a" stroke="#ffffff" stroke-width="1.2" opacity="0.75" />
    <text x="25" y="30" font-family="'Space Grotesk', sans-serif" font-size="16" font-weight="700" fill="#ffffff" letter-spacing="2">
      MUHAMMAD NAWAZ <tspan fill="#C00000">// LEAD MOTION DESIGNER</tspan>
    </text>

    <!-- Container Bar 2 (Timeline Slider Track) -->
    <g transform="translate(0, 60)">
      <rect x="0" y="0" width="820" height="38" rx="4" fill="#0d0b0a" stroke="#ffffff" stroke-width="1.2" opacity="0.75" />
      <line x1="210" y1="19" x2="680" y2="19" stroke="#ffffff" stroke-width="2" opacity="0.4" />
      <circle cx="210" cy="19" r="4" fill="#C00000" />
      <!-- Arrow Icon at End -->
      <path d="M 770,19 L 795,19 M 788,12 L 795,19 L 788,26" stroke="#ffffff" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.85" />
    </g>
  </g>
</svg>
`)}`;
