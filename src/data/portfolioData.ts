import { Project, ExperienceItem, ServiceItem, SkillCategory, ToolItem, ProcessStep, SocialLink } from '../types';
import { YADGAR_E_FATAH_PROJECTION_IMAGE } from './yadgarVisual';
import { ZALMI_JERSEY_3D_IMAGE } from './zalmiJerseyVisual';
import { DOLPHIN_HOLOGRAM_3D_IMAGE } from './dolphinVisual';

export const PERSONAL_INFO = {
  name: "MUHAMMAD NAWAZ",
  title: "ANIMATOR • MOTION DESIGNER • VIDEO EDITOR",
  tagline: "TURNING IDEAS INTO MOTION.",
  shortBio: "I transform ideas, concepts and stories into engaging visual experiences through frame-accurate 2D animation, dynamic motion graphics, and high-impact video editing.",
  location: "Islamabad, Pakistan / Worldwide Remote",
  email: "05nawazkhan@gmail.com",
  phone: "+92 300 0000000", // <!-- REPLACE WITH YOUR PHONE -->
  availability: "Available for Freelance & Contract (Q3/Q4 2026)",
  yearsExperience: "2+",
  completedProjects: "30+",
  clientsCount: "5+",
  primarySoftware: "After Effects & Premiere Pro",
};

export const PROJECTS: Project[] = [
  {
    id: "sting-mercedes-amg-f1",
    number: "01",
    title: "STING® × MERCEDES-AMG PETRONAS F1",
    category: "Commercials",
    dateRange: "03/12/2026 – 11/12/2026",
    shortDescription: "Created 2D animations, motion graphics, video edits, and projection mapping content for the launch campaign, delivering engaging visual experiences for digital marketing and event activations.",
    fullDescription: "A high-impact launch campaign for the STING® × Mercedes-AMG PETRONAS F1 partnership. Spearheaded the creation of dynamic 2D animations, speed-ramped video edits, kinetic typography, and large-scale projection mapping visuals engineered for high-visibility event activations and global digital marketing rollout.",
    challenge: "Synchronize high-octane Formula 1 energy with STING®'s bold brand identity across diverse surfaces ranging from ultra-wide arena projection screens to fast-paced mobile video feeds.",
    solution: "Designed custom vector motion assets in Illustrator, combined speed-ramped camera tracking with particle energy bursts in After Effects, and engineered high-resolution projection mapping grids.",
    impact: "Delivered an electrifying visual identity package for global launch, driving immense digital marketing engagement and packed on-site event activations.",
    tools: ["After Effects", "Premiere Pro", "Projection Mapping", "2D Animation", "DaVinci Resolve"],
    duration: "Launch Campaign",
    client: "STING® × Mercedes-AMG PETRONAS F1",
    year: "2026",
    role: "Lead Motion Designer & Video Editor",
    thumbnail: "/images/sting-mercedes-amg-f1-thumb.jpg",
    frames: ["/images/sting-mercedes-amg-f1-frame-1.jpg"],
    videoUrl: "/videos/sting-mercedes-amg-f1-video.mp4",
    aspectRatio: "16:9",
    featured: true,
  },
  {
    id: "pm-fm-speech-2026",
    number: "02",
    title: "PM–FM SPEECH 2026 | AI TECHNOLOGY ANIMATION",
    category: "Motion Graphics",
    dateRange: "2025",
    shortDescription: "Created a professional AI-themed motion animation designed to visually support and enhance the PM–FM Speech 2026. The animation integrates futuristic AI visuals, digital interfaces, data-driven graphics, and technology-focused motion elements synchronized with the speech, creating a modern and engaging visual experience.",
    fullDescription: "Created a professional AI-themed motion animation designed to visually support and enhance the PM–FM Speech 2026. The animation integrates futuristic AI visuals, digital interfaces, data-driven graphics, and technology-focused motion elements synchronized with the speech, creating a modern and engaging visual experience.",
    challenge: "Synchronize complex futuristic AI interface visuals, real-time data flows, and technological motion sequences with the keynote orator's speech pacing.",
    solution: "Engineered high-contrast futuristic cyber-HUD elements, animated neural data streams, and dynamic infographic motion graphics timed frame-by-frame with the address.",
    impact: "Elevated the speech presentation to global technological standard, earning widespread acclaim from summit delegates and broadcast audiences.",
    tools: ["After Effects", "Cinema 4D", "AI Animation", "Premiere Pro", "Illustrator"],
    duration: "Keynote Package",
    client: "PM–FM Speech 2026",
    year: "2025",
    role: "AI Technology Motion Designer & Animator",
    linkUrl: "",
    linkLabel: "",
    thumbnail: "/images/pm-fm-speech-2026-thumb.jpg",
    frames: ["/images/pm-fm-speech-2026-frame-1.jpg"],
    videoUrl: "/videos/pm-fm-speech-2026-video.mp4",
    aspectRatio: "16:9",
    featured: true,
  },
  {
    id: "hec-video-3-the-future",
    number: "03",
    title: "HEC VIDEO 3 | THE FUTURE",
    category: "Motion Graphics",
    dateRange: "2025",
    shortDescription: "Created a futuristic visual concept for HEC showcasing the future of education through Artificial Intelligence, digital learning, smart classrooms, emerging technologies, and innovation. The video presents a vision of a digitally empowered higher-education ecosystem where technology enhances learning, research, and prepares students for the future workforce.",
    fullDescription: "Created a futuristic visual concept for HEC showcasing the future of education through Artificial Intelligence, digital learning, smart classrooms, emerging technologies, and innovation. The video presents a vision of a digitally empowered higher-education ecosystem where technology enhances learning, research, and prepares students for the future workforce.\n\nFocus: AI in Education • Digital Transformation • Future of Learning • Emerging Technologies\n\nThe concept aligns with HEC’s ongoing focus on AI integration, digital transformation, and future-ready skills in Pakistan’s higher-education sector.",
    challenge: "Translate advanced educational technology concepts into visually captivating, futuristic motion sequences highlighting AI integration, smart classrooms, and future-ready student skills.",
    solution: "Designed high-tech holographic educational interfaces, smart classroom digital environments, and fluid AI conceptual animations representing next-generation learning ecosystems.",
    impact: "Established a visionary benchmark for higher-education digital transformation initiatives, communicating HEC's vision of modern AI-powered learning.",
    tools: ["After Effects", "AI Animation", "Premiere Pro", "Motion Graphics", "Photoshop", "Illustrator"],
    duration: "Concept Showcase",
    client: "Higher Education Commission (HEC)",
    year: "2025",
    role: "AI & Visual Content Creator",
    thumbnail: "/images/hec-video-3-the-future-thumb.jpg",
    frames: ["/images/hec-video-3-the-future-frame-1.jpg"],
    videoUrl: "/videos/hec-video-3-the-future-video.mp4",
    aspectRatio: "16:9",
    featured: true,
  },
  {
    id: "sco-summit-islamabad",
    number: "04",
    title: "SHANGHAI COOPERATION ORGANIZATION (SCO) SUMMIT",
    category: "Motion Graphics",
    dateRange: "12/10/2024 – 17/10/2024",
    shortDescription: "Created high-level diplomatic summit motion graphics, monumental stage LED backdrops, plenary screen packages, and opening ceremony visual identity sequences.",
    fullDescription: "Designed and animated the full visual broadcast package and on-stage LED screen installations for the historic Shanghai Cooperation Organization (SCO) Summit in Islamabad. Delivered crisp high-resolution motion loops, dignitary walk-up animations, national flag motion designs, and seamless stage background graphics.",
    challenge: "Deliver pixel-perfect, color-calibrated motion graphics across ultra-wide custom stage LED aspect ratios with zero margin for error under international diplomatic scrutiny.",
    solution: "Constructed mathematically aligned modular visual templates in After Effects, utilizing ProRes 4444 delivery and hardware-accelerated playback codecs for live broadcast switching.",
    impact: "Flawless real-time execution across all summit sessions attended by international heads of state, broadcast globally.",
    tools: ["After Effects", "Premiere Pro", "LED Stage Visuals", "Motion Graphics", "Illustrator"],
    duration: "Plenary Package",
    client: "SCO Summit Secretariat Islamabad",
    year: "2024",
    role: "Lead Visual Package & Stage LED Motion Designer",
    thumbnail: "/images/sco-summit-islamabad-thumb.jpg",
    frames: ["/images/sco-summit-islamabad-frame-1.jpg"],
    videoUrl: "/videos/sco-summit-islamabad-video.mp4",
    aspectRatio: "16:9",
    featured: true,
  },
  {
    id: "fresh-orange-v1-2d-promotional-ad",
    number: "05",
    title: "FRESH ORANGE V1 | 2D PROMOTIONAL AD",
    category: "2D Animation",
    dateRange: "2024",
    shortDescription: "Created a vibrant 2D animated promotional advertisement for the Fresh Orange brand, designed to showcase the product through engaging visuals, smooth motion graphics, and brand-focused storytelling. The video combines colorful animation, dynamic transitions, and promotional messaging to create an eye-catching advertising experience.",
    fullDescription: "Created a vibrant 2D animated promotional advertisement for the Fresh Orange brand, designed to showcase the product through engaging visuals, smooth motion graphics, and brand-focused storytelling. The video combines colorful animation, dynamic transitions, and promotional messaging to create an eye-catching advertising experience.",
    challenge: "Design colorful, fluid 2D animation and dynamic transitions that highlight product freshness, beverage dynamism, and commercial brand messaging in an eye-catching format.",
    solution: "Developed custom illustrated 2D vector assets, crafted liquid-smooth morph transitions, and choreographed bouncy kinetic motion graphics synced with commercial audio.",
    impact: "Delivered an engaging brand promotional video with high viewer retention and vibrant brand identity impact.",
    tools: ["After Effects", "2D Animation", "Illustrator", "Premiere Pro", "Motion Graphics"],
    duration: "Commercial Spot",
    client: "Fresh Orange Brand",
    year: "2024",
    role: "2D Animator & Motion Designer",
    thumbnail: "/images/fresh-orange-v1-2d-promotional-ad-thumb.jpg",
    frames: ["/images/fresh-orange-v1-2d-promotional-ad-frame-1.jpg"],
    videoUrl: "/videos/fresh-orange-v1-2d-promotional-ad-video.mp4",
    aspectRatio: "16:9",
    featured: true,
  },
  {
    id: "fortress-stadium-horse-cattle-show",
    number: "06",
    title: "FORTRESS STADIUM — THE HORSE & CATTLE SHOW 2025",
    category: "Projection Mapping",
    dateRange: "05/02/2025 – 14/02/2025",
    shortDescription: "Engineered large-scale stadium projection mapping, cultural arena dynamic visuals, laser-synced motion graphics, and live ceremony broadcast overlays.",
    fullDescription: "Complete arena visual package and large-scale architectural and ground projection mapping for the historic National Horse & Cattle Show 2025 held at Fortress Stadium Lahore. Designed colossal stadium floor projection mapping sequences, horse parade motion backdrops, torchlight ceremony visuals, and real-time live event graphics.",
    challenge: "Map ultra-high lumen laser projectors onto the vast stadium arena floor while maintaining vibrant color saturation and seamless synchronization with live performances.",
    solution: "Constructed complex UV surface projection maps, layered dynamic folk and contemporary visual motifs, and baked frame-locked rendering sequences.",
    impact: "Delivered a spellbinding visual spectacle for over 50,000 live arena spectators and nationwide television audiences.",
    tools: ["Projection Mapping", "After Effects", "Premiere Pro", "2D Motion Graphics", "DaVinci Resolve"],
    duration: "Arena Live Show",
    client: "National Horse & Cattle Show / Fortress Stadium",
    year: "2025",
    role: "Stadium Projection Mapping & Motion Designer",
    thumbnail: "/images/fortress-stadium-horse-cattle-show-thumb.jpg",
    frames: ["/images/fortress-stadium-horse-cattle-show-frame-1.jpg"],
    videoUrl: "/videos/fortress-stadium-horse-cattle-show-video.mp4",
    aspectRatio: "16:9",
    featured: true,
  },
  {
    id: "peshawar-zalmi-yellowstorm-2025",
    number: "07",
    title: "PESHAWAR ZALMI YELLOWSTORM 2025",
    category: "Video Editing",
    dateRange: "17/03/2025 – 17/03/2025",
    shortDescription: "Created live matchday arena visual packages, explosive YellowStorm hype motion sequences, 2D stadium ribbon animations, and rapid social recap edits.",
    fullDescription: "An electrifying matchday motion and video editing sprint for Peshawar Zalmi's flagship YellowStorm campaign. Produced high-voltage stadium perimeter LED animations, player boundary celebration graphics, dynamic match countdown openers, and instant viral social video packages.",
    challenge: "Generate live, matchday-ready video edits and energetic motion clips under intense real-time turnaround times during high-stakes PSL tournament play.",
    solution: "Built optimized modular MOGRT templates, pre-rendered lightning and yellow ember VFX layers, and executed rapid timeline cuts with synchronized bass-heavy audio.",
    impact: "Ignited stadium crowd energy across 30,000+ fans and drove massive real-time digital engagement across trending sports topics.",
    tools: ["Premiere Pro", "After Effects", "Motion Graphics", "Live Production Assets"],
    duration: "Matchday Series",
    client: "Peshawar Zalmi Franchise",
    year: "2025",
    role: "Live Event Motion & Arena Video Editor",
    thumbnail: "/images/peshawar-zalmi-yellowstorm-2025-thumb.jpg",
    frames: ["/images/peshawar-zalmi-yellowstorm-2025-frame-1.jpg", "/images/peshawar-zalmi-psl-kit-reveal-frame-1.jpg"],
    videoUrl: "/videos/peshawar-zalmi-yellowstorm-2025-video.mp4",
    aspectRatio: "16:9",
    featured: true,
  },
  {
    id: "elegant-vertical-promo-v2",
    number: "08",
    title: "ELEGANT VERTICAL PROMO V2 | BRAND PROMOTIONAL VIDEO",
    category: "Commercials",
    dateRange: "2025",
    shortDescription: "Created an elegant vertical promotional video for a brand, focusing on premium visual presentation, smooth transitions, refined motion graphics, and engaging product-focused storytelling. The video was designed for modern digital platforms to strengthen brand presence and deliver a polished promotional experience.",
    fullDescription: "Created an elegant vertical promotional video for a brand, focusing on premium visual presentation, smooth transitions, refined motion graphics, and engaging product-focused storytelling. The video was designed for modern digital platforms to strengthen brand presence and deliver a polished promotional experience.",
    challenge: "Deliver a high-end luxury brand aesthetic within a vertical 9:16 format with seamless visual pacing, refined typography, and product-focused motion design.",
    solution: "Choreographed fluid cinematic transitions, elegant kinetic typography, soft lighting particle effects, and high-retention vertical composition tailored for digital platforms.",
    impact: "Significantly strengthened the brand's digital presence with a polished, high-converting vertical promotional campaign.",
    tools: ["After Effects", "Premiere Pro", "Motion Graphics", "Vertical Video", "Photoshop"],
    duration: "Vertical Promo",
    client: "Brand Commercial Client",
    year: "2025",
    role: "Lead Motion Designer & Video Editor",
    thumbnail: "/images/elegant-vertical-promo-v2-thumb.jpg",
    frames: ["/images/elegant-vertical-promo-v2-frame-1.jpg"],
    videoUrl: "/videos/elegant-vertical-promo-v2-video.mp4",
    aspectRatio: "9:16",
    featured: true,
  },
  {
    id: "indus-ai-week-2026",
    number: "09",
    title: "INDUS AI WEEK 2026",
    category: "Motion Graphics",
    dateRange: "13/02/2026 – 20/02/2026",
    shortDescription: "Designed cutting-edge AI summit branding animations, holographic generative motion visualizers, dynamic LED stage backgrounds, and keynote speaker reveal sequences.",
    fullDescription: "Comprehensive visual branding and stage motion design for Indus AI Week 2026. Crafted futuristic neural network visualizers, generative motion loops, animated session bumpers, and holographic speaker introduction sequences for global artificial intelligence researchers and pioneers.",
    challenge: "Evoke the cutting edge of artificial intelligence and deep learning through original motion graphics without relying on generic tech clichés.",
    solution: "Developed customized mathematical particle simulations in After Effects, paired with sleek typography animations and crimson-accented neural mesh overlays.",
    impact: "Enhanced the aesthetic caliber of the international summit, seamlessly showcased across multiple auditorium screens and live global streams.",
    tools: ["After Effects", "Premiere Pro", "Motion Design", "Cinema 4D", "Photoshop"],
    duration: "Summit Package",
    client: "Indus AI Week Technology Forum",
    year: "2026",
    role: "AI Summit Visual Director & Motion Artist",
    thumbnail: "/images/indus-ai-week-2026-thumb.jpg",
    frames: ["/images/indus-ai-week-2026-frame-1.jpg"],
    videoUrl: "/videos/indus-ai-week-2026-video.mp4",
    aspectRatio: "16:9",
    featured: true,
  },
  {
    id: "marka-e-haq-yadgar-e-fatah-2026",
    number: "10",
    title: "MARKA-E-HAQ YADGAR-E-FATAH 2026",
    category: "Projection Mapping",
    dateRange: "14/08/2026 – 14/08/2026",
    shortDescription: "A patriotic 14 August 2026 projection mapping experience created to transform a building into a vibrant visual celebration of Pakistan’s Independence Day. Featuring dynamic animations, iconic visuals, colors, and national elements synchronized with the architecture.",
    fullDescription: "A powerful blend of motion graphics, storytelling, and light designed to create a memorable Independence Day experience at Yadgar-e-Fatah in honor of Marka-e-Haq (Executed by 3COM). Transformed the monumental architectural facade with synchronized projection mapping, featuring animated hanging lantern motifs, dynamic national emblems, volumetric lighting transitions, and patriotic narrative visuals.",
    challenge: "Precisely map high-output laser projections onto the multi-pillar arch architecture of the Yadgar-e-Fatah monument with optical alignment and vibrant color preservation against the night sky.",
    solution: "Engineered customized geometric projection UV templates, animated rhythmic hanging lantern sequences and patriotic motion graphics in After Effects, and pre-calibrated multi-projector blend feeds.",
    impact: "Mesmerized live spectators and delivered an unforgettable 79th Independence Day visual centerpiece celebration.",
    tools: ["Projection Mapping", "After Effects", "2D Animation", "Architectural Mapping", "Premiere Pro", "Photoshop"],
    duration: "Independence Day Show",
    client: "Marka-e-Haq / Yadgar-e-Fatah (Executed by 3COM)",
    year: "2026",
    role: "Projection Mapping & Motion Designer",
    thumbnail: "/images/marka-e-haq-yadgar-e-fatah-2026-thumb.jpg",
    frames: ["/images/marka-e-haq-yadgar-e-fatah-2026-frame-1.jpg"],
    videoUrl: "/videos/marka-e-haq-yadgar-e-fatah-2026-video.mp4",
    aspectRatio: "16:9",
    featured: true,
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "movingstone",
    organization: "Movingstone Digital",
    role: "Lead Animator & Motion Designer",
    period: "2024 — Present",
    location: "Studio / Remote",
    type: "Full-Time Agency",
    description: "Spearheading 2D animation, kinetic graphics packages, and commercial video post-production for high-growth tech brands, agencies, and digital creators.",
    responsibilities: [
      "Directed end-to-end 2D character and motion graphic pipelines from initial storyboarding to final render.",
      "Engineered reusable MOGRT templates, saving the production team over 30% turnaround time on recurring campaigns.",
      "Collaborated closely with art directors, sound engineers, and copywriters to ensure precise narrative pacing.",
      "Oversaw color correction, audio mixing, and multi-format delivery across broadcast, social, and web platforms."
    ],
    skills: ["2D Animation", "After Effects", "Kinetic Typography", "Video Editing", "Creative Direction"]
  },
  {
    id: "freelance-motion",
    organization: "Independent Motion & Video Studio",
    role: "Freelance Animator & Video Editor",
    period: "2024 — Present",
    location: "Worldwide Remote",
    type: "Client Engagements",
    description: "Partnering with international startups, YouTube creators, and commercial clients to produce explainer videos, brand teasers, and high-retention short-form content.",
    responsibilities: [
      "Delivered 50+ commercial explainers, promo trailers, and social video reels with 100% on-time completion record.",
      "Conducted client discovery sessions to translate marketing goals into compelling visual scripts and styleframes.",
      "Optimized video formats for viral algorithms across TikTok, Reels, YouTube Shorts, and LinkedIn video feeds.",
      "Integrated AI video and modern compositing workflows to accelerate production without losing artistic integrity."
    ],
    skills: ["Premiere Pro", "Social Media Reels", "Explainer Videos", "Color Grading", "Client Management"]
  },
  {
    id: "digital-visuals",
    organization: "Creative Media Labs",
    role: "Senior Animator & Video Assistant",
    period: "2024",
    location: "Studio",
    type: "Apprenticeship / Production",
    description: "Supported senior motion artists with vector asset preparation, keyframing, rotoscoping, and multi-camera rough cuts.",
    responsibilities: [
      "Prepared layered vector illustrations in Adobe Illustrator ready for character rigging in After Effects.",
      "Executed precision sound effect alignment, b-roll assembly, and subtitle animations.",
      "Maintained organized asset libraries, project archives, and rendering queues."
    ],
    skills: ["Adobe Illustrator", "Photoshop", "Asset Rigging", "Rough Cutting", "Keyframing"]
  }
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    number: "01",
    title: "2D Animation",
    tagline: "Fluid, expressive character & vector animation",
    description: "Bringing static illustrations to life with custom character rigging, frame-by-frame nuance, smooth easing, and captivating visual storytelling.",
    deliverables: ["Character Rigging & Walk Cycles", "Vector Motion Graphics", "Logo Stings & Intros", "Lottie / Web-Ready JSON Animations"],
    iconName: "Film"
  },
  {
    number: "02",
    title: "Motion Graphics",
    tagline: "Kinetic typography & broadcast branding",
    description: "Dynamic typography, UI/UX interaction visualizers, isometric systems, and broadcast-ready motion packages that demand viewer attention.",
    deliverables: ["Kinetic Typography", "UI / App Motion Demos", "Brand Guidelines in Motion", "Commercial Overlays & Lower-Thirds"],
    iconName: "Zap"
  },
  {
    number: "03",
    title: "Video Editing",
    tagline: "Rhythmic pacing, color grading & audio design",
    description: "Professional post-production that elevates raw footage into cinematic narratives with seamless cuts, sound effects, and color mastery.",
    deliverables: ["Multi-Camera Editing", "Cinematic Color Grading (LUTs)", "Dialogue Polish & Audio Mastering", "Dynamic Transitions & VFX"],
    iconName: "Scissors"
  },
  {
    number: "04",
    title: "Social Media Reels & Shorts",
    tagline: "High-retention, viral-engineered vertical video",
    description: "Hook-driven vertical edits designed specifically for YouTube Shorts, Instagram Reels, and TikTok to maximize watch time and shares.",
    deliverables: ["Punchy Captions & Animations", "Hook Optimization (0-3 sec)", "Sound FX Synchronized Cuts", "B-Roll Motion Enhancements"],
    iconName: "Smartphone"
  },
  {
    number: "05",
    title: "Explainer Videos",
    tagline: "Simplifying complex ideas into engaging stories",
    description: "Turn intricate software, SaaS workflows, or complex hardware features into clear, conversion-oriented animated explainers.",
    deliverables: ["Script & Storyboard Translation", "Custom Vector Styleframes", "Voiceover Integration & Sync", "Full 4K HD Multi-platform Master"],
    iconName: "Sparkles"
  },
  {
    number: "06",
    title: "AI-Generated Video & Hybrid VFX",
    tagline: "Next-generation generative workflows & compositing",
    description: "Harnessing cutting-edge AI video generation tools coupled with manual manual cleanup, frame tracking, and After Effects compositing.",
    deliverables: ["Neural Video Style Transfer", "Generative Visual B-Roll", "Hybrid Motion Compositing", "Upscaling & Frame Interpolation"],
    iconName: "Cpu"
  }
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    category: "ANIMATION",
    description: "Mastery of timing, spacing, anticipation, and kinetic energy across 2D & motion frameworks.",
    skills: [
      { name: "2D Character Animation", focus: "Rigging, Lip-sync & Walk Cycles", level: "Expert" },
      { name: "Motion Graphics", focus: "Kinetic Typography & Vector Systems", level: "Expert" },
      { name: "Character Rigging", focus: "Duik Bassel & Limber", level: "Advanced" },
      { name: "Explainer Storytelling", focus: "Pacing & Visual Metaphors", level: "Expert" },
      { name: "Lottie / Web Animation", focus: "Bodymovin & Lightweight SVG", level: "Advanced" }
    ]
  },
  {
    category: "VIDEO & POST-PRODUCTION",
    description: "Precise editorial rhythm, storytelling, sound design, and color finishing.",
    skills: [
      { name: "Video Editing", focus: "Narrative, Commercial & Multi-cam", level: "Expert" },
      { name: "Social Media Reels", focus: "Viral Pacing & Dynamic Retention", level: "Expert" },
      { name: "Color Grading", focus: "LUT Creation & Color Balancing", level: "Advanced" },
      { name: "Sound Design & SFX", focus: "Foley, Audio Polish & Beat-Sync", level: "Advanced" },
      { name: "Podcast Post-Production", focus: "Multitrack Restoration & B-Roll", level: "Advanced" }
    ]
  },
  {
    category: "DESIGN & VISUAL STORY",
    description: "Building the aesthetic foundation: styleframes, vectors, and visual composition.",
    skills: [
      { name: "Storyboarding", focus: "Scene Layout & Camera Direction", level: "Expert" },
      { name: "Vector Illustration", focus: "Asset Prep & Character Design", level: "Expert" },
      { name: "Graphic & UI Design", focus: "Layout, Grid & Typography", level: "Advanced" },
      { name: "Styleframe Development", focus: "Moodboards & Art Direction", level: "Expert" },
      { name: "Visual Effects (VFX)", focus: "Tracking, Roto & Compositing", level: "Advanced" }
    ]
  }
];

export const TOOLS_DATA: ToolItem[] = [
  {
    name: "Adobe After Effects",
    category: "Animation & Motion",
    purpose: "Primary engine for 2D animation, kinetic graphics, VFX compositing, and expression-based motion.",
    badge: "Core Stack",
    accent: "from-red-600/30 to-red-950/40"
  },
  {
    name: "Adobe Premiere Pro",
    category: "Video Editing",
    purpose: "Long-form cutting, commercial editing, multi-camera sync, dynamic audio mastering, and final assembly.",
    badge: "Core Stack",
    accent: "from-red-700/30 to-zinc-950/40"
  },
  {
    name: "Adobe Illustrator",
    category: "Vector Design",
    purpose: "Crafting modular vector characters, icons, and scene assets structured specifically for animation rigging.",
    badge: "Design",
    accent: "from-orange-700/20 to-red-950/40"
  },
  {
    name: "Adobe Photoshop",
    category: "Visual Design",
    purpose: "Matte painting, styleframe textures, photo retouching, clean plates, and custom brushwork.",
    badge: "Design",
    accent: "from-blue-700/20 to-red-950/40"
  },
  {
    name: "DaVinci Resolve",
    category: "Color & Finish",
    purpose: "Advanced color grading, studio finishing, HDR balancing, and high-fidelity rendering.",
    badge: "Post-Production",
    accent: "from-red-800/30 to-zinc-950/40"
  },
  {
    name: "Blender",
    category: "3D Motion Accents",
    purpose: "3D camera projection, stylized 3D asset modeling, lighting accents, and hybrid 2D/3D compositing.",
    badge: "3D Motion",
    accent: "from-amber-700/20 to-red-950/40"
  },
  {
    name: "CapCut & Mobile Tools",
    category: "Rapid Social",
    purpose: "Fast-turnaround vertical short-form assembly, auto-caption refinement, and trending audio synchronization.",
    badge: "Social Media",
    accent: "from-red-600/20 to-zinc-950/40"
  },
  {
    name: "AI Video & Neural Tools",
    category: "Generative VFX",
    purpose: "Runway, Midjourney, and neural video generation workflows for rapid concept art and hybrid visual effects.",
    badge: "Next-Gen",
    accent: "from-red-500/30 to-red-950/40"
  }
];

export const PROCESS_DATA: ProcessStep[] = [
  {
    number: "01",
    phase: "DISCOVER",
    title: "Discovery & Creative Briefing",
    description: "Deep dive into your project vision, core message, target audience, and brand guidelines to establish clear creative targets.",
    details: [
      "Understand project goals, deliverables & deadlines",
      "Analyze audience psychology and distribution platform",
      "Align on tone of voice, visual direction & mood"
    ],
    timelineEst: "Day 1-2"
  },
  {
    number: "02",
    phase: "PLAN",
    title: "Scripting & Storyboarding",
    description: "Transforming the concept into a scene-by-scene roadmap with script breakdown, camera direction, and pacing beats.",
    details: [
      "Script structuring & voiceover timing review",
      "Sketched storyboard boards with camera transitions",
      "Audio track selection and sound atmosphere alignment"
    ],
    timelineEst: "Day 3-5"
  },
  {
    number: "03",
    phase: "DESIGN",
    title: "Styleframes & Asset Creation",
    description: "Crafting the visual identity of the project with high-resolution vector artwork, typography, and color schemes.",
    details: [
      "Designing key hero frames for client approval",
      "Preparing layered vector assets ready for rigging",
      "Establishing typographic hierarchy and motion palette"
    ],
    timelineEst: "Day 5-8"
  },
  {
    number: "04",
    phase: "ANIMATE",
    title: "Motion Production & Keyframing",
    description: "Breathing life into the frames with character rigging, kinetic typography, camera moves, and physics-based easing.",
    details: [
      "Character rigging & natural movement cycles",
      "Precision keyframing with custom speed graphs",
      "Secondary motion, follow-through & micro-animations"
    ],
    timelineEst: "Day 8-14"
  },
  {
    number: "05",
    phase: "EDIT & COMPOSITE",
    title: "Sound Design, VFX & Color Grading",
    description: "Elevating the animation with immersive audio effects, cinematic color grading, atmospheric lighting, and seamless cuts.",
    details: [
      "Custom sound effects (whooshes, impacts, ambient foley)",
      "Color balancing and filmic grain integration",
      "Motion blur, glow layering & optical composites"
    ],
    timelineEst: "Day 14-17"
  },
  {
    number: "06",
    phase: "DELIVER",
    title: "Revisions, Optimization & Master Delivery",
    description: "Final client review round, audio mastering, and exporting into all required formats (4K, 9:16, Web Lottie, ProRes).",
    details: [
      "Collaborative feedback integration & polish",
      "Multi-platform master exports (16:9, 9:16, 1:1, GIF)",
      "Organized source files & project handover"
    ],
    timelineEst: "Day 18-20"
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "LinkedIn",
    handle: "nawaz-khan-247741246",
    url: "https://www.linkedin.com/in/nawaz-khan-247741246/",
    icon: "Linkedin"
  },
  {
    platform: "Instagram",
    handle: "@2d_animator.1",
    url: "https://www.instagram.com/2d_animator.1/",
    icon: "Instagram"
  }
];
