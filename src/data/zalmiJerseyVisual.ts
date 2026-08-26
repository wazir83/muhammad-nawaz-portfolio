// High-fidelity SVG recreation of the official Peshawar Zalmi PSL 3D Apparel Kit Reveal
export const ZALMI_JERSEY_3D_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1100" width="100%" height="100%">
  <defs>
    <!-- Background: Studio Retro TV Wall Blur -->
    <radialGradient id="studioLighting" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#2a2520" />
      <stop offset="40%" stop-color="#181513" />
      <stop offset="85%" stop-color="#0a0807" />
      <stop offset="100%" stop-color="#040303" />
    </radialGradient>

    <!-- TV Monitor Stack Grids (Blurred Studio Background) -->
    <linearGradient id="tvBezel" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2c2825" />
      <stop offset="50%" stop-color="#1b1816" />
      <stop offset="100%" stop-color="#0f0e0d" />
    </linearGradient>

    <linearGradient id="tvScreen" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1e1c19" />
      <stop offset="100%" stop-color="#12100e" />
    </linearGradient>

    <!-- 3D Jersey Fabric Gradient (Charcoal Navy Micro-textured) -->
    <linearGradient id="jerseyBody" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#1f222b" />
      <stop offset="25%" stop-color="#2a2e3b" />
      <stop offset="55%" stop-color="#21242f" />
      <stop offset="85%" stop-color="#191c24" />
      <stop offset="100%" stop-color="#13151c" />
    </linearGradient>

    <!-- Metallic Gold Accents Gradient -->
    <linearGradient id="zalmiGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff2aa" />
      <stop offset="25%" stop-color="#eec752" />
      <stop offset="60%" stop-color="#c99718" />
      <stop offset="100%" stop-color="#916408" />
    </linearGradient>

    <!-- Gold Collar Trim -->
    <linearGradient id="goldCollar" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f5d76e" />
      <stop offset="50%" stop-color="#d4a329" />
      <stop offset="100%" stop-color="#9e7415" />
    </linearGradient>

    <!-- 3D Torso Depth Shadow -->
    <linearGradient id="torsoShadow" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#000000" stop-opacity="0.6" />
      <stop offset="20%" stop-color="#000000" stop-opacity="0" />
      <stop offset="80%" stop-color="#000000" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0.75" />
    </linearGradient>

    <!-- Jersey Rim Light Glow -->
    <filter id="jerseyGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="15" stdDeviation="25" flood-color="#000000" flood-opacity="0.9" />
    </filter>

    <filter id="softGoldGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>

    <!-- Fabric Pique Texture Pattern -->
    <pattern id="fabricPique" width="6" height="6" patternUnits="userSpaceOnUse">
      <rect width="6" height="6" fill="transparent" />
      <circle cx="2" cy="2" r="0.8" fill="#ffffff" opacity="0.04" />
      <circle cx="5" cy="5" r="0.8" fill="#000000" opacity="0.15" />
    </pattern>
  </defs>

  <!-- Background Environment (Studio with Stacked CRT TV Monitors) -->
  <rect width="1000" height="1100" fill="url(#studioLighting)" />

  <!-- Background Stacked TV Monitors (Blurred Depth of Field) -->
  <g opacity="0.35" filter="blur(6px)">
    <!-- Top Row TVs -->
    <rect x="20" y="30" width="280" height="220" rx="15" fill="url(#tvBezel)" stroke="#3d3732" stroke-width="6" />
    <rect x="35" y="45" width="250" height="190" rx="8" fill="url(#tvScreen)" />

    <rect x="340" y="20" width="320" height="240" rx="15" fill="url(#tvBezel)" stroke="#3d3732" stroke-width="6" />
    <rect x="360" y="35" width="280" height="205" rx="8" fill="url(#tvScreen)" />

    <rect x="690" y="30" width="290" height="220" rx="15" fill="url(#tvBezel)" stroke="#3d3732" stroke-width="6" />
    <rect x="705" y="45" width="260" height="190" rx="8" fill="url(#tvScreen)" />

    <!-- Mid / Lower Row TVs -->
    <rect x="20" y="580" width="300" height="380" rx="15" fill="url(#tvBezel)" stroke="#3d3732" stroke-width="6" />
    <rect x="40" y="600" width="260" height="340" rx="8" fill="url(#tvScreen)" />
    <!-- Zalmi Logo blurred on TV screen -->
    <circle cx="170" cy="740" r="45" fill="#eec752" opacity="0.5" />

    <rect x="700" y="580" width="280" height="380" rx="15" fill="url(#tvBezel)" stroke="#3d3732" stroke-width="6" />
    <rect x="720" y="600" width="240" height="340" rx="8" fill="url(#tvScreen)" />
  </g>

  <!-- Ambient Golden Backlight for 3D Floating Jersey -->
  <ellipse cx="500" cy="480" rx="360" ry="420" fill="#c99718" opacity="0.12" />

  <!-- 3D FLOATING JERSEY MANNEQUIN / APPAREL MODEL -->
  <g filter="url(#jerseyGlow)" transform="translate(20, -10)">
    
    <!-- Outer White Side Panels (Raglan Cut Ergonomics) -->
    <!-- Left White Rib Panel -->
    <path d="M 315,480 Q 305,650 325,920 L 355,925 Q 335,660 345,490 Z" fill="#e8ebf0" opacity="0.95" />
    <!-- Right subtle seam -->
    <path d="M 725,510 Q 730,680 720,920 L 735,920 Q 745,670 735,500 Z" fill="#e8ebf0" opacity="0.2" />

    <!-- Main Torso 3D Silhouette -->
    <path d="M 390,135 
             C 430,120 570,120 610,135 
             L 765,220 
             C 800,245 835,320 835,465 
             L 730,505 
             L 745,940 
             C 745,955 680,965 500,965 
             C 320,965 315,955 315,940 
             L 330,490 
             L 215,445 
             C 210,320 245,245 285,220 
             Z" 
          fill="url(#jerseyBody)" 
          stroke="#111318" 
          stroke-width="3" />

    <!-- Fabric Pique Overlayer -->
    <path d="M 390,135 C 430,120 570,120 610,135 L 765,220 C 800,245 835,320 835,465 L 730,505 L 745,940 C 745,955 680,965 500,965 C 320,965 315,955 315,940 L 330,490 L 215,445 C 210,320 245,245 285,220 Z" 
          fill="url(#fabricPique)" />

    <!-- 3D Form Shadowing / Light Curvature -->
    <path d="M 390,135 C 430,120 570,120 610,135 L 765,220 C 800,245 835,320 835,465 L 730,505 L 745,940 C 745,955 680,965 500,965 C 320,965 315,955 315,940 L 330,490 L 215,445 C 210,320 245,245 285,220 Z" 
          fill="url(#torsoShadow)" />

    <!-- Gold Trim Piping Along Side Flanks -->
    <path d="M 370,230 Q 375,540 375,930" stroke="url(#zalmiGold)" stroke-width="4.5" fill="none" stroke-linecap="round" />
    <path d="M 380,240 Q 385,540 385,930" stroke="#ffffff" stroke-width="1.5" fill="none" opacity="0.6" />

    <path d="M 725,230 Q 720,540 720,930" stroke="url(#zalmiGold)" stroke-width="3" fill="none" opacity="0.7" />

    <!-- Left Sleeve Details -->
    <!-- Gold Geometric Lightning/Storm Chevron Accents on Shoulders -->
    <g transform="translate(235, 175)">
      <!-- Gold Star Bolt -->
      <polygon points="40,20 85,10 110,60 85,75 75,55 35,65" fill="url(#zalmiGold)" stroke="#ffffff" stroke-width="2" />
      <polygon points="5,70 45,65 55,105 20,115" fill="url(#zalmiGold)" />
      <!-- Ventured Knowmads Sponsor Patch -->
      <g transform="translate(20, 130) rotate(-15)">
        <polygon points="0,5 12,0 18,15 6,20" fill="url(#zalmiGold)" />
        <polygon points="10,5 22,0 28,15 16,20" fill="url(#zalmiGold)" />
        <text x="32" y="10" font-family="'Space Grotesk', sans-serif" font-size="10" font-weight="900" fill="url(#zalmiGold)" letter-spacing="1">VENTURED</text>
        <text x="32" y="20" font-family="'Space Grotesk', sans-serif" font-size="11" font-weight="900" fill="url(#zalmiGold)" letter-spacing="1">KNOWMADS</text>
      </g>
      <!-- Sleeve Cuff Geometric Triangles -->
      <g transform="translate(-15, 235) rotate(-18)">
        <rect x="0" y="0" width="135" height="32" fill="#1b1c24" stroke="url(#zalmiGold)" stroke-width="2" />
        <polygon points="10,32 25,5 40,32" fill="#ffffff" opacity="0.8" />
        <polygon points="45,32 60,5 75,32" fill="url(#zalmiGold)" />
        <polygon points="80,32 95,5 110,32" fill="#ffffff" opacity="0.8" />
      </g>
    </g>

    <!-- Right Sleeve Details -->
    <g transform="translate(680, 185)">
      <!-- Right Shoulder Chevron Pattern -->
      <polygon points="35,10 75,30 55,80 20,65" fill="url(#zalmiGold)" stroke="#ffffff" stroke-width="2" />
      <!-- TCL / Dawn Sponsors on Sleeve -->
      <g transform="translate(30, 125) rotate(18)">
        <text x="0" y="12" font-family="'Space Grotesk', 'Impact', sans-serif" font-size="24" font-weight="900" fill="url(#zalmiGold)" letter-spacing="2">TCL</text>
        <text x="0" y="32" font-family="'Space Grotesk', sans-serif" font-size="16" font-weight="800" fill="url(#zalmiGold)" letter-spacing="3">DAWN</text>
      </g>
      <!-- Sleeve Cuff -->
      <g transform="translate(25, 240) rotate(16)">
        <rect x="0" y="0" width="125" height="32" fill="#1b1c24" stroke="url(#zalmiGold)" stroke-width="2" />
        <polygon points="15,32 30,5 45,32" fill="url(#zalmiGold)" />
        <polygon points="50,32 65,5 80,32" fill="#ffffff" opacity="0.8" />
        <polygon points="85,32 100,5 115,32" fill="url(#zalmiGold)" />
      </g>
    </g>

    <!-- MANDARIN / POLO COLLAR WITH BUTTON PLACKET -->
    <!-- Gold Mandarin Neck Collar -->
    <path d="M 405,130 Q 500,165 595,130 L 610,95 Q 500,65 390,95 Z" fill="url(#goldCollar)" stroke="#d4a329" stroke-width="2" />
    <!-- Inner Neck Cutout -->
    <ellipse cx="500" cy="100" rx="90" ry="25" fill="#161413" />

    <!-- Center Button Placket (Gold Vertical Strip) -->
    <g transform="translate(478, 128)">
      <rect x="5" y="0" width="34" height="185" rx="4" fill="url(#goldCollar)" stroke="#a17513" stroke-width="2" />
      <line x1="22" y1="0" x2="22" y2="185" stroke="#785309" stroke-width="1.5" />
      
      <!-- 3 Embossed Gold Buttons -->
      <!-- Button 1 -->
      <circle cx="22" cy="30" r="9" fill="url(#zalmiGold)" stroke="#523906" stroke-width="2" />
      <circle cx="22" cy="30" r="4" fill="#694908" />
      <line x1="18" y1="30" x2="26" y2="30" stroke="#ffd700" stroke-width="2" />

      <!-- Button 2 -->
      <circle cx="22" cy="90" r="9" fill="url(#zalmiGold)" stroke="#523906" stroke-width="2" />
      <circle cx="22" cy="90" r="4" fill="#694908" />
      <line x1="18" y1="90" x2="26" y2="90" stroke="#ffd700" stroke-width="2" />

      <!-- Button 3 -->
      <circle cx="22" cy="150" r="9" fill="url(#zalmiGold)" stroke="#523906" stroke-width="2" />
      <circle cx="22" cy="150" r="4" fill="#694908" />
      <line x1="18" y1="150" x2="26" y2="150" stroke="#ffd700" stroke-width="2" />
    </g>

    <!-- CHEST BADGES & EMBLEMS -->
    <!-- Left Chest: Stylized 'FG' / Franchise Monogram -->
    <g transform="translate(440, 240)">
      <path d="M 0,0 L 28,0 L 22,8 L 10,8 L 8,16 L 20,16 L 15,24 L 0,24 Z" fill="url(#zalmiGold)" />
      <path d="M 12,28 L 26,28 L 20,40 L 6,40 Z" fill="url(#zalmiGold)" />
    </g>

    <!-- Right Chest: Official Peshawar Zalmi Crest -->
    <g transform="translate(660, 225)" filter="url(#softGoldGlow)">
      <!-- Star on Top -->
      <polygon points="30,0 33,8 41,8 35,13 37,21 30,16 23,21 25,13 19,8 27,8" fill="url(#zalmiGold)" />
      <!-- Crest Shield / Turban Motif -->
      <path d="M 15,22 Q 30,16 45,22 L 50,42 Q 30,55 10,42 Z" fill="url(#zalmiGold)" />
      <!-- Zalmi Text Ribbon -->
      <rect x="5" y="44" width="50" height="15" rx="3" fill="#1b1c24" stroke="url(#zalmiGold)" stroke-width="1.5" />
      <text x="30" y="55" font-family="'Space Grotesk', sans-serif" font-size="9" font-weight="900" fill="url(#zalmiGold)" text-anchor="middle" letter-spacing="1">ZALMI</text>
    </g>

    <!-- MAIN CHEST SPONSOR: "Haier" in Pristine Metallic Gold -->
    <g transform="translate(500, 425)" filter="url(#softGoldGlow)">
      <text x="0" y="0" 
            text-anchor="middle" 
            font-family="'Plus Jakarta Sans', 'Inter', 'Helvetica Neue', Arial, sans-serif" 
            font-size="96" 
            font-weight="800" 
            fill="url(#zalmiGold)" 
            letter-spacing="-1">
        Haier
      </text>
    </g>

    <!-- Subtle Golden Light Edge Sheen on Jersey Curve -->
    <path d="M 400,320 Q 500,335 600,320" stroke="url(#zalmiGold)" stroke-width="1.5" fill="none" opacity="0.35" />
    <path d="M 370,680 Q 500,705 630,680" stroke="url(#zalmiGold)" stroke-width="1" fill="none" opacity="0.25" />

    <!-- Bottom Hem Golden Stitching -->
    <path d="M 320,935 Q 500,960 740,935" stroke="url(#zalmiGold)" stroke-width="3" stroke-dasharray="6,4" fill="none" opacity="0.8" />
  </g>
</svg>
`)}`;
