// Editable Tech Hobbyist projects list for /projects
// Sourced from github.com/MajesticGarden

export const GITHUB_PROFILE_URL = 'https://github.com/MajesticGarden';

export const PROJECT_CATEGORIES = [
  { id: 'ALL', label: 'All Projects' },
  { id: 'MACOS', label: 'macOS Apps' },
  { id: 'INFRA', label: 'Infrastructure' },
  { id: 'WEB', label: 'Web' },
];

export const PROJECTS = [
  {
    id: 'photomerge',
    number: '01',
    title: 'PhotoMerge for macOS',
    category: 'MACOS',
    status: 'SHIPPED',
    statusTone: 'accent',
    year: '2026',
    summary:
      'Native Apple Silicon macOS app that identifies duplicate and similar photos, recommends the sharpest keeper, and keeps every cleanup reversible via System Trash and Undo.',
    highlights: [
      'Built for Apple Silicon (M1+) & macOS 14 Sonoma+',
      'Non-destructive review before moving or deleting',
      'Supports both local folders and Apple Photos libraries',
    ],
    stack: ['macOS', 'Apple Silicon', 'Swift', 'Mac App Store'],
    links: [
      { label: 'Support & FAQ ↗', href: 'https://majesticgarden.github.io/PhotoMerge/support.html' },
      { label: 'GitHub ↗', href: 'https://github.com/MajesticGarden/PhotoMerge' },
    ],
  },
  {
    id: 'aidedupe',
    number: '02',
    title: 'AIDedupe',
    category: 'MACOS',
    status: 'ACTIVE BUILD',
    statusTone: 'default',
    year: '2026',
    summary:
      'GPU-accelerated macOS image deduplication and quality scanner combining Metal compute shaders with Apple Vision on-device machine learning.',
    highlights: [
      'Metal compute shaders for fast GPU downsampling',
      '2048-dim Vision feature prints + aesthetic quality scoring',
      '3-column SwiftUI comparative inspector & QuickLook previews',
    ],
    stack: ['SwiftUI', 'Metal', 'Apple Vision', 'QuickLook'],
    links: [
      { label: 'Live Preview ↗', href: 'https://aidedupe.vercel.app' },
    ],
    visibilityNote: 'Private repo · In active development',
  },
  {
    id: 'aiculler',
    number: '03',
    title: 'AiCuller',
    category: 'MACOS',
    status: 'ACTIVE BUILD',
    statusTone: 'default',
    year: '2026',
    summary:
      'AI-assisted desktop photo culling app for macOS designed to speed up high-volume wedding and editorial selects without leaving the local machine.',
    highlights: [
      'Native macOS 14+ Swift application',
      'Built around real photographer culling workflows',
      'Privacy-first local processing on Apple Silicon',
    ],
    stack: ['Swift', 'macOS 14+', 'On-Device AI'],
    links: [],
    visibilityNote: 'Private repo · In active development',
  },
  {
    id: 'lutmaster',
    number: '04',
    title: 'LutMaster',
    category: 'MACOS',
    status: 'ACTIVE BUILD',
    statusTone: 'default',
    year: '2026',
    summary:
      'Native Swift LUT and color-pipeline utility for macOS with EXIF metadata awareness, crafted for cinema and still-photography grading workflows.',
    highlights: [
      'Modular Swift Package architecture (LutMasterLib)',
      'EXIF metadata parsing via SwiftExif',
      'Tailored for macOS 14+ color workflows',
    ],
    stack: ['Swift', 'SwiftExif', 'Color Science', 'macOS'],
    links: [],
    visibilityNote: 'Private repo · In active development',
  },
  {
    id: 'homelab',
    number: '05',
    title: 'GMKtec K12 Private Cloud Homelab',
    category: 'INFRA',
    status: 'RUNNING 24/7',
    statusTone: 'accent',
    year: '2026',
    summary:
      'Self-hosted private cloud and edge-routing stack on an AMD Ryzen 7 8745HS mini-PC running Proxmox VE, virtualized OpenWrt, and 50+ Docker microservices.',
    highlights: [
      'Proxmox VE hypervisor with isolated OpenWrt dual-2.5GbE router',
      'AMD Radeon 780M GPU passthrough for hardware transcoding',
      'Caddy reverse proxy, Tailscale mesh VPN, and Homebridge',
    ],
    stack: ['Proxmox VE', 'OpenWrt', 'Docker', 'Tailscale', 'Caddy'],
    links: [],
    visibilityNote: 'Private infrastructure repo',
  },
  {
    id: 'mainfolio',
    number: '06',
    title: 'MainFolio (momovahed.com)',
    category: 'WEB',
    status: 'LIVE',
    statusTone: 'accent',
    year: '2026',
    summary:
      'Custom portfolio, 14-column infinite parallax artboard, editorial monograph reader, and Cloudflare Pages + Turnstile studio platform.',
    highlights: [
      'Zero-bloat React + Vite + GSAP infinite canvas',
      'Automated thumbnail pipeline & dual color/monochrome mode',
      'Serverless Cloudflare Functions contact brief with Turnstile',
    ],
    stack: ['React', 'Vite', 'GSAP', 'Cloudflare Pages'],
    links: [
      { label: 'GitHub ↗', href: 'https://github.com/MajesticGarden/MainFolio' },
      { label: 'Open Artboard →', to: '/portfolio' },
    ],
  },
];
