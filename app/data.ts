export type ProjectDownload = {
  platform: 'windows' | 'android'
  label: string
  title: string
  url: string
}

export type ProjectCaseStudy = {
  slug: string
  seoTitle: string
  seoDescription: string
  role: string
  repoName: string
  overview: string
  problem: string
  architectureTitle: string
  architectureSummary: string
  architectureSteps: { step: string; detail: string }[]
  technicalHighlights: { title: string; body: string }[]
  securityOrReliability: string[]
  verification: string[]
  limitations: string[]
  disclaimer?: string
  relatedSlugs: string[]
}

export type Project = {
  id: string
  name: string
  logo: string
  logoBg?: string
  featured: boolean
  tagline: string
  desc: string
  tags: string[]
  liveUrl?: string | null
  downloads?: ProjectDownload[]
  githubUrl: string
  metrics?: string[]
  status?: string
  pipeline?: { icon: string; label: string; sub: string }[]
  caseStudy?: ProjectCaseStudy
}

export const projects: Project[] = [
  {
    id: 'agrichain',
    name: 'AgriChain',
    logo: '/logos/agrichain.png',
    featured: true,
    tagline: 'Blockchain Parametric Crop Insurance',
    desc: 'Decentralized crop insurance dApp where farmers receive automatic smart-contract payouts when rainfall drops below a threshold—no manual claims or middlemen. Powered by a cryptographically signed off-chain weather oracle.',
    tags: ['Solidity', 'Hardhat', 'Ethers.js', 'React', 'Node.js', 'MongoDB', 'Firebase'],
    liveUrl: 'https://agrichain.tech/',
    githubUrl: 'https://github.com/sejeeswarank/AgriChain',
    metrics: ['Solidity ^0.8.19', 'ECDSA Weather Oracle', '5x Parametric Payout'],
    status: 'ongoing',
    pipeline: [
      { icon: 'user', label: 'Farmer Buys Policy', sub: 'React + MetaMask' },
      { icon: 'cloud', label: 'Oracle Fetches Weather', sub: 'Open Meteo API + Signed' },
      { icon: 'link', label: 'Smart Contract Verifies', sub: 'Solidity on Ethereum' },
      { icon: 'check', label: 'Automatic Payout', sub: 'No manual claim needed' },
    ],
    caseStudy: {
      slug: 'agrichain',
      seoTitle: 'AgriChain | Blockchain Crop Insurance',
      seoDescription:
        'Explore AgriChain, a decentralized parametric crop insurance dApp pairing Ethereum Solidity smart contracts with a signed Open-Meteo weather oracle.',
      role: 'Smart Contract, Oracle & Full-Stack Engineer',
      repoName: 'sejeeswarank/AgriChain',
      overview:
        'AgriChain automates parametric crop insurance by pairing an Ethereum Solidity contract (AgriChainPolicy.sol) with a Node.js weather oracle that fetches rainfall measurements from Open-Meteo, signs reports using ECDSA, and triggers trust-minimized on-chain payouts without manual claim adjusters.',
      problem:
        'Traditional crop insurance relies on slow manual damage assessments, opaque claim reviews, and administrative overhead that delays relief to small-scale farmers after adverse weather events.',
      architectureTitle: 'On-Chain Contract & Signed Oracle Architecture',
      architectureSummary:
        'Farmers buy policies on-chain by paying an ETH premium tied to a location index, rainfall threshold, and coverage window. An off-chain Node.js oracle periodically polls active policies, queries Open-Meteo rainfall totals, signs the keccak256 payload, and invokes submitOracleReport for on-chain signature verification and automated payout execution.',
      architectureSteps: [
        {
          step: '1. Policy Creation (React + MetaMask)',
          detail: 'Farmers authenticate via Firebase Auth, connect MetaMask, and call createPolicy() with indexId, rainfall threshold, start/end timestamps, and msg.value premium.',
        },
        {
          step: '2. Off-Chain Weather Polling (60s Loop)',
          detail: 'oracle-service/index.js fetches active policies from Express/MongoDB, deduplicates coordinate indices (lat,lon), and queries daily precipitation_sum via Open-Meteo.',
        },
        {
          step: '3. Cryptographic Signing (ECDSA)',
          detail: 'Rainfall is scaled by 100, hashed via solidityPackedKeccak256([bytes32, uint256, uint256]), and signed with the authorized oracle private key.',
        },
        {
          step: '4. On-Chain Verification & 5x Payout',
          detail: 'AgriChainPolicy.sol recovers the signer via ecrecover, verifies signer == oracle, checks active time windows, and transfers 5x premium when rainfall < threshold.',
        },
      ],
      technicalHighlights: [
        {
          title: 'On-Chain ECDSA Signature Recovery',
          body: 'AgriChainPolicy.sol implements splitSignature and ecrecover against "\\x19Ethereum Signed Message:\\n32" hashes so only reports signed by the configured oracle address can trigger state updates.',
        },
        {
          title: 'Location Deduplication in Oracle Service',
          body: 'The oracle deduplicates unique indexId coordinates before calling Open-Meteo to reduce redundant API requests when multiple policies cover the same region.',
        },
        {
          title: 'Off-Chain Event Indexing & Notifications',
          body: 'An Express + MongoDB backend mirrors policy metadata and weather logs for responsive UI querying alongside email OTP and Resend notifications.',
        },
      ],
      securityOrReliability: [
        'Strict signer == oracle cryptographic verification enforced inside submitOracleReport before evaluating payouts.',
        'Policy state guards (!paidOut && active) prevent duplicate payouts for the same policy.',
        'Explicit balance check (address(this).balance >= payoutAmount) and owner-restricted withdraw() access control.',
      ],
      verification: [
        'Verified contract architecture directly in contracts/AgriChainPolicy.sol (Solidity ^0.8.19, Hardhat deployment scripts) and oracle-service/index.js.',
        'End-to-end manual payout verification flow documented for Hardhat local EVM nodes (chain ID 1337/31337) and MetaMask.',
      ],
      limitations: [
        'Project status is ongoing and intended as a testnet/prototype dApp rather than audited mainnet financial infrastructure.',
        'submitOracleReport currently iterates sequentially over allPolicies, which would need indexId-keyed active-policy mappings to scale gas costs in production.',
        'Automated 5x payouts depend on the contract holding sufficient pre-funded liquidity reserves.',
      ],
      relatedSlugs: ['kctracker', 'geofence-vision', 'chronocare-ai'],
    },
  },
  {
    id: 'kctracker',
    name: 'KCTracker',
    logo: '/logos/kctracker.png',
    featured: false,
    tagline: 'Offline Indian Bank Statement Ledger System',
    desc: 'Auto-detects Indian banks and converts raw PDF, CSV, and Excel statements into structured financial ledgers through a 10-phase normalization pipeline. Uses Fernet-encrypted password storage and runs fully offline.',
    tags: ['Python', 'Flask', 'SQLite', 'pandas', 'pdfplumber', 'Fernet', 'Chart.js'],
    downloads: [
      {
        platform: 'windows',
        label: 'Win',
        title: 'Download for Windows (.exe)',
        url: 'https://github.com/sejeeswarank/KCTracker/releases/download/v2.0.0/KCTracker.Setup.exe',
      },
      {
        platform: 'android',
        label: 'APK',
        title: 'Download for Android (.apk)',
        url: 'https://github.com/sejeeswarank/KCTracker-Andriod/releases/download/v1.0.0/KC.Tracker.apk',
      },
    ],
    githubUrl: 'https://github.com/sejeeswarank/KCTracker',
    metrics: ['7 Bank Parsers', 'AES-256 + PBKDF2 (600K)', '100% Offline Multi-User'],
    caseStudy: {
      slug: 'kctracker',
      seoTitle: 'KCTracker | Bank Statement & Ledger Management',
      seoDescription:
        'Explore KCTracker, an offline-first application for bank statement parsing, transaction management and personal financial ledger tracking.',
      role: 'Full-Stack & Product Engineer',
      repoName: 'sejeeswarank/KCTracker',
      overview:
        'KCTracker (v2.0.0) is a self-hosted, offline personal and small-business banking ledger that converts raw PDF, CSV, and Excel bank statements into a searchable double-entry financial dashboard—shipping as a Windows desktop installer (.exe) and Android companion build (.apk).',
      problem:
        'Indian bank statements vary widely in column headers, date formats, password protection, and noisy UPI/NEFT narrations, forcing individuals and small businesses to rely on manual spreadsheets or cloud finance apps that upload sensitive financial records.',
      architectureTitle: 'Offline Ingestion, Normalization & Encrypted Ledger Pipeline',
      architectureSummary:
        'All parsing, merchant cleanup, SQLite persistence, and reporting run locally with zero telemetry. Encrypted PDF credentials live in an AES-256-CBC vault and are decrypted solely in memory during parsing.',
      architectureSteps: [
        {
          step: '1. Multi-Format Statement Upload (Up to 16 MB)',
          detail: 'Accepts PDF, CSV, and Excel statements with optional auto-fill of encrypted PDF passwords from the per-bank Bank Password Vault.',
        },
        {
          step: '2. Bank Auto-Detection & Parsing (7 Indian Banks)',
          detail: 'Dedicated parsers normalize statements from HDFC Bank, Bank of Baroda (BOB), Indian Overseas Bank (IOB), Indian Bank, Karur Vysya Bank (KVB), Canara Bank, and SBI.',
        },
        {
          step: '3. Reconciliation Preview & Merchant Cleanup',
          detail: 'Surfaces a pre-save diagnostics warning if reconciliation fails, cleans noisy UPI/NEFT narrations, and learns user-defined merchant display aliases.',
        },
        {
          step: '4. Multi-Tenant SQLite Ledger, Analytics & Exports',
          detail: 'Stores records inside per-user isolated SQLite databases powering FullCalendar daily views, debit/credit ledgers, Chart.js cashflow trends, and ephemeral PDF/Excel/TXT exports.',
        },
      ],
      technicalHighlights: [
        {
          title: '7 Built-In Indian Bank Parsers',
          body: 'Handles bank-specific statement layouts for HDFC, BOB, IOB, Indian Bank, KVB, Canara Bank, and SBI across PDF, CSV, and Excel exports.',
        },
        {
          title: 'Encrypted Offline Backup Format (.kctbackup)',
          body: 'Bundles transactions, merchant aliases, and profile data using PBKDF2-HMAC-SHA256 (600,000 iterations) + AES-256 encryption, supporting both Full Restore (overwrite) and Merge modes.',
        },
        {
          title: 'Zero-Persistence On-Demand Exports',
          body: 'PDF, Excel (.xlsx), and plain-text statement reports are generated on demand, streamed to the browser, and immediately deleted from disk.',
        },
      ],
      securityOrReliability: [
        'User authentication protected with salted bcrypt hashes and rate-limited login (10 requests/min, 50 requests/hr).',
        'Bank PDF passwords encrypted at rest with Fernet (AES-256-CBC) and decrypted only in memory during parsing—never logged or exported.',
        'Per-user isolated SQLite databases plus signed server sessions with SameSite cookie policy.',
        '100% offline execution with zero external telemetry or cloud dependency.',
      ],
      verification: [
        'Shipped Windows 10/11 64-bit installer release (v2.0.0, KCTracker.Setup.exe, ~60–65 MB) and Android APK release (v1.0.0, KC.Tracker.apk).',
        'Architecture, supported bank list (7 built-in parsers), security controls, and backup specification verified against the public repository documentation.',
      ],
      limitations: [
        'Built-in parser support in v2.0.0 covers 7 documented Indian banks (HDFC, BOB, IOB, Indian Bank, KVB, Canara Bank, SBI); statements from unlisted banks require future parser additions.',
        'Desktop installer targets Windows 10/11 (64-bit) with ~60–65 MB disk footprint; mobile distribution is provided separately as an Android APK.',
      ],
      relatedSlugs: ['geofence-vision', 'chronocare-ai', 'agrichain'],
    },
  },
  {
    id: 'blocklens', logoBg: '#111111',
    name: 'BlockLens',
    logo: '/logos/blocklens.png',
    featured: false,
    tagline: 'AI Image Forensics & Deepfake Detection Platform',
    desc: 'Multimodal AI forensics platform combining a 6+ PyTorch model ensemble with Gemini 2.5 Flash to classify real, AI-generated, and deepfake images—learning from user feedback with verifiable verdicts registered on Ethereum Sepolia.',
    tags: ['PyTorch', 'Gemini API', 'Streamlit', 'Solidity', 'Web3.py'],
    liveUrl: 'https://blocklens.streamlit.app',
    githubUrl: 'https://github.com/sejeeswarank/BlockLens',
  },
  {
    id: 'blocksafeguard', logoBg: '#111111',
    name: 'BlockSafeguard',
    logo: '/logos/blocksafeguard.png',
    featured: false,
    tagline: 'Cloud & Blockchain Enterprise DDoS Protection',
    desc: 'Dual-layer DDoS blocking combining Flask traffic filtering with AWS NACL rules, logging security actions immutably on blockchain. Includes Firebase auth, role-based access, and Docker + Gunicorn deployment on AWS EC2.',
    tags: ['Flask', 'Solidity', 'AWS', 'Firebase', 'Docker', 'Web3.py'],
    liveUrl: 'https://blocksafeguard.vercel.app',
    githubUrl: 'https://github.com/sejeeswarank/BlockSafeguard',
  },
  {
    id: 'chronocare',
    name: 'ChronoCare AI',
    logo: '/logos/chronocare.png',
    featured: false,
    tagline: 'Hybrid ML Chronic Disease Risk Engine',
    desc: 'Predicts Diabetes, Hypertension, CKD, and CVD risk using hybrid machine learning models and clinical rule engines. Features role-based Doctor and Patient portals with JWT auth and downloadable PDF clinical reports.',
    tags: ['Scikit-learn', 'Flask', 'React', 'TailwindCSS', 'ReportLab'],
    liveUrl: null,
    githubUrl: 'https://github.com/sejeeswarank/ChronoCare',
    metrics: ['4 Disease Models', '80/80 Pytest Passing', 'Hybrid Rules + ML'],
    caseStudy: {
      slug: 'chronocare-ai',
      seoTitle: 'ChronoCare AI | Healthcare Project',
      seoDescription:
        'Explore ChronoCare AI, a hybrid ML and rule-engine healthcare prototype spanning four chronic disease models, Flask APIs, React, and PDF reports.',
      role: 'ML & Full-Stack Software Engineer',
      repoName: 'sejeeswarank/ChronoCare',
      overview:
        'ChronoCare AI is a registry-driven multi-disease chronic risk prototype spanning Diabetes, Hypertension, Chronic Kidney Disease (CKD), and Cardiovascular Disease—combining deterministic clinical threshold heuristics with Scikit-learn/XGBoost models, multi-format report intake, and longitudinal patient tracking.',
      problem:
        'Raw patient lab records arrive across fragmented PDF, Excel, and CSV formats with inconsistent biomarker names, while pure ML scores lack deterministic guardrails for critical clinical thresholds like severe hypertension or elevated HbA1c.',
      architectureTitle: 'Registry-Driven Hybrid ML & Rule Engine',
      architectureSummary:
        'A Flask backend orchestrates disease detection from incoming parameters via DISEASE_REGISTRY, fuses deterministic rule scoring with ML model probabilities in hybrid_decision, tracks longitudinal risk trends, and serves JWT-protected React/Vite portals for doctors and patients.',
      architectureSteps: [
        {
          step: '1. Multi-Format Clinical Intake (PDF / Excel / CSV)',
          detail: 'api/routes.py (/extract-report) parses tabular reports with pdfplumber/PyPDF and normalizes biomarker aliases (e.g., fasting blood sugar to Glucose) directly into form inputs.',
        },
        {
          step: '2. Registry-Driven Disease Matching',
          detail: 'backend/disease_registry.py maps Diabetes (8 features), Hypertension (10 features), CKD (13 features), and Cardio XGB (13 features) to pre-trained .pkl pipelines.',
        },
        {
          step: '3. Hybrid Rule + ML Risk Classification',
          detail: 'backend/hybrid_logic.py combines rule_engine heuristics (rule_score >= 60 -> High Risk) with ML probabilities (ml_prob >= 0.5 -> High Risk, >= 0.3 -> Moderate Risk) alongside timeline trend checks.',
        },
        {
          step: '4. Role-Based Portals & ReportLab PDF Export',
          detail: 'JWT middleware separates Doctor (multi-patient triage & analytics) and Patient (locked personal timeline) views with one-click ReportLab PDF clinical summary generation.',
        },
      ],
      technicalHighlights: [
        {
          title: 'Extensible Registry Architecture',
          body: 'Adding a fifth chronic condition requires only a new DISEASE_REGISTRY entry and rule function—multi_disease_engine.py auto-detects matching conditions from provided columns without branching.',
        },
        {
          title: 'Deterioration Trend & Alert Engine',
          body: 'timeline_engine.py and alert_engine.py analyze longitudinal patient history to flag deteriorating trajectories even when moderate-risk thresholds alone have not spiked.',
        },
        {
          title: 'Google Drive Sync with Local JSON Fallback',
          body: 'drive_storage.py persists patient timelines locally with an abstraction layer for per-user Google Drive storage.',
        },
      ],
      securityOrReliability: [
        'JWT role-based access control (auth.py and auth_middleware.py) restricting Patient portals strictly to their own history.',
        'Explicit defensive input validation raising TypeError / ValueError on non-DataFrame payloads or missing required clinical columns.',
        'Non-mutating pipeline design verified to preserve original input DataFrames.',
      ],
      verification: [
        'Verified 80/80 pytest test suite passing in 0.58s (backend/backend_test_results.txt) covering rule scoring, threshold classification, trend detection, alerts, hybrid engine, and per-disease prediction pipelines.',
        'Verified 4 serialized disease models and feature schemas directly in backend/disease_registry.py and backend/models/.',
      ],
      limitations: [
        'No live public deployment is currently hosted (liveUrl intentionally omitted).',
        'Model evaluation benchmarks vary by dataset and are not presented as clinical validation.',
      ],
      disclaimer:
        'Educational and software engineering prototype only. ChronoCare AI is not a certified medical device and must not be used for clinical diagnosis or patient treatment decisions.',
      relatedSlugs: ['kctracker', 'geofence-vision', 'agrichain'],
    },
  },
  {
    id: 'sisteventcalendar',
    name: 'SIST Event Calendar',
    logo: '/logos/sisteventcalendar.png',
    featured: false,
    tagline: 'Role-Based College Event Management Platform',
    desc: 'Full-stack event management platform with role-based access for Students, Organizers, and Staff, built as a TypeScript monorepo with Next.js 14 App Router, Express, and Firebase.',
    tags: ['TypeScript', 'Next.js 14', 'Firebase', 'Express', 'TailwindCSS'],
    liveUrl: 'https://sisteventcalendar.vercel.app',
    githubUrl: 'https://github.com/sejeeswarank/sisteventcalendar',
  },
  {
    id: 'catalyst',
    name: 'CATalyst',
    logo: '/logos/catalyst.svg',
    featured: false,
    tagline: 'Heavy Equipment Fleet Management & Demand Forecasting',
    desc: 'CAT-branded fleet operations dashboard backed by live Supabase data, featuring a two-step booking to RFID gate-scan rental workflow, a rule-based alert engine, and a scikit-learn 7-day demand forecast.',
    tags: ['React', 'Vite', 'Flask', 'Supabase', 'scikit-learn', 'TailwindCSS'],
    githubUrl: 'https://github.com/sejeeswarank/CATalyst',
  },
  {
    id: 'geofence',
    name: 'GeoFence Vision',
    logo: '/logos/geofence.png',
    featured: false,
    tagline: 'Real-Time YOLOv8 Camera Geo-Fencing Security',
    desc: 'FastAPI, OpenCV, and YOLOv8 camera security app running a real-time detection, tracking, and geo-fence verification pipeline with Firebase auth, a multi-camera dashboard, and per-user Google Drive snapshot persistence.',
    tags: ['FastAPI', 'OpenCV', 'YOLOv8', 'Firebase', 'Google Drive API'],
    liveUrl: 'https://geofence-ai.onrender.com/app',
    githubUrl: 'https://github.com/sejeeswarank/GeoFence',
    metrics: ['9 COCO Classes', 'LAB CLAHE + Centroid', '2.0s Alert Cooldown'],
    caseStudy: {
      slug: 'geofence-vision',
      seoTitle: 'GeoFence Vision | AI & Geospatial Project',
      seoDescription:
        'Explore GeoFence Vision, a real-time FastAPI, OpenCV, and YOLOv8 surveillance workspace with centroid tracking and Shapely polygon geo-fencing.',
      role: 'Computer Vision & Backend Engineer',
      repoName: 'sejeeswarank/GeoFence',
      overview:
        'GeoFence Vision (v3.0.0) is a real-time FastAPI, OpenCV, and YOLOv8 surveillance workspace that detects targeted humans and animals across webcam, RTSP IP, or mobile camera streams, assigns persistent tracking IDs, and fires state-transition alerts when subjects cross custom Shapely polygon zones.',
      problem:
        'Naive camera object detectors spam duplicate alerts on every frame, misfire on irrelevant background classes, distort colors during naive brightness boosting, and misclassify targets standing on zone boundaries.',
      architectureTitle: '6-Stage Vision Detection, Tracking & Polygon Alert Pipeline',
      architectureSummary:
        'Every video frame flows through modular Python stages—optional LAB-space CLAHE enhancement, YOLOv8n inference filtered to 9 target classes, confidence-prioritized centroid tracking, boundary-inclusive Shapely containment, and cooldown-gated transition alerts—behind a Firebase-authenticated FastAPI dashboard.',
      architectureSteps: [
        {
          step: '1. Camera Ingestion (Webcam / RTSP / Mobile)',
          detail: 'Captures live frames (configured at 640x480, JPEG stream quality 75) across saved multi-camera profiles.',
        },
        {
          step: '2. LAB-Space CLAHE Preprocessing',
          detail: 'preprocessing.py converts BGR frames to LAB color space, applies CLAHE (clipLimit=2.0, 8x8 tile grid) solely to the Lightness channel plus optional Gaussian blur to boost low-light clarity without RGB hue shift.',
        },
        {
          step: '3. YOLOv8n Inference (9 Target Classes)',
          detail: 'detector.py runs yolov8n.pt at imgsz=960 (conf=0.2) and retains only 9 relevant COCO classes (person, dog, cat, horse, sheep, cow, elephant, bear, bird) to minimize background noise.',
        },
        {
          step: '4. Centroid Tracking, Shapely Polygon & Cooldown Alerts',
          detail: 'tracker.py matches IDs within 80px (tolerating 8 missed frames), geofence.py evaluates Polygon.covers(Point), and alerts.py logs safe/alert transitions with a 2.0s per-object cooldown.',
        },
      ],
      technicalHighlights: [
        {
          title: 'Boundary-Inclusive Shapely Polygon Logic',
          body: 'geofence.py intentionally uses Shapely polygon.covers(Point(x, y)) instead of contains() so objects resting directly on a drawn perimeter line are handled cleanly without boundary jitter.',
        },
        {
          title: 'Confidence-Sorted Centroid Association',
          body: 'tracker.py sorts frame detections by confidence before matching against existing same-label centroids so strong detections retain stable #id labels across frames.',
        },
        {
          title: 'O(1) Ring-Buffer Alerting & Transition Filtering',
          body: 'alerts.py uses collections.deque(maxlen=200) and triggers alerts only when an object transitions between safe and alert states with a 2.0s cooldown—preventing per-frame log floods.',
        },
      ],
      securityOrReliability: [
        'Firebase ID token verification (Authorization: Bearer <token>) enforced via auth_service.py on dashboard and storage endpoints.',
        'Per-user JSON zone settings and event history persisted inside isolated Google Drive appDataFolder storage (drive_storage.py) with graceful local fallback.',
        'Dedicated FastAPI OpenAPI docs exposed at /docs.',
      ],
      verification: [
        'Verified full 6-stage module implementation across backend/detector.py, preprocessing.py, tracker.py, geofence.py, alerts.py, config.py, and API_DOCUMENTATION.md.',
        'Hosted live application and FastAPI /docs endpoint at https://geofence-ai.onrender.com/app.',
      ],
      limitations: [
        'Real-time frame rate depends on host hardware and camera source; unbenchmarked FPS claims are intentionally omitted.',
        'Hosted on Render free-tier infrastructure, so initial cold-start requests may take extra seconds to wake.',
        'Default config sets PREPROCESSING_ENABLED = False until toggled on in the dashboard.',
      ],
      relatedSlugs: ['kctracker', 'chronocare-ai', 'agrichain'],
    },
  },
]

export function getCaseStudyProjects() {
  return projects.filter((p): p is Project & { caseStudy: ProjectCaseStudy } => Boolean(p.caseStudy))
}

export function getProjectByCaseStudySlug(slug: string) {
  return getCaseStudyProjects().find(p => p.caseStudy.slug === slug)
}

export const skillCategories = [
  {
    id: 'languages',
    label: 'Languages',
    heading: 'Programming Languages',
    icon: 'code',
    skills: [
      { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'Solidity', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/solidity/solidity-original.svg' },
      { name: 'C', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg' },
      { name: 'SQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    ],
  },
  {
    id: 'frameworks',
    label: 'Frameworks',
    heading: 'Full-Stack and API Frameworks',
    icon: 'layers',
    skills: [
      { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Next.js 14', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
      { name: 'FastAPI', logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='11' fill='%23009688'/%3E%3Cpath fill='%23fff' d='M13.2 4.5L7.5 13h4.2l-1 6.5 5.8-8.5h-4.2l.9-6.5z'/%3E%3C/svg%3E" },
      { name: 'Flask', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg' },
      { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'Express', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
      { name: 'Vite', logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23646CFF' d='M22 4.5L12.5 21a.6.6 0 0 1-1 0L2 4.5a.6.6 0 0 1 .6-.9l9.4 1.7 9.4-1.7a.6.6 0 0 1 .6.9z'/%3E%3Cpath fill='%23FFD62E' d='M15.8 3l-5.6 1.1-.6 6.7 2.8-.6-.8 4.4 1.7-.3-1.1 4.2 5.4-8.3-2.9.6L15.8 3z'/%3E%3C/svg%3E" },
      { name: 'Streamlit', logo: 'https://raw.githubusercontent.com/gilbarbara/logos/main/logos/streamlit.svg' },
      { name: 'TailwindCSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
      { name: 'Bootstrap', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
      { name: 'Pandas', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
      { name: 'PyTorch', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
    ],
  },
  {
    id: 'blockchain',
    label: 'Blockchain',
    heading: 'Blockchain and Web3 Engineering',
    icon: 'link',
    skills: [
      { name: 'Solidity', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/solidity/solidity-original.svg' },
      { name: 'Hardhat', logo: 'https://raw.githubusercontent.com/gilbarbara/logos/main/logos/hardhat-icon.svg' },
      { name: 'Web3.py', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/web3js/web3js-original.svg' },
      { name: 'Ethers.js', logo: 'https://raw.githubusercontent.com/gilbarbara/logos/main/logos/ethers.svg' },
      { name: 'MetaMask', logo: 'https://raw.githubusercontent.com/gilbarbara/logos/main/logos/metamask-icon.svg' },
      { name: 'Ethereum', logo: 'https://raw.githubusercontent.com/gilbarbara/logos/main/logos/ethereum.svg' },
      { name: 'Oracles', logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 69'%3E%3Cpath fill='%23375BD2' d='M30 0l8.7 5L30 10l-8.7-5L30 0zM0 15l8.7-5 8.7 5-8.7 5L0 15zm51.3 0l8.7-5-8.7 5zM8.7 20l8.7 5v10L8.7 40 0 35V25l8.7-5zm42.6 0L60 25v10l-8.7 5-8.7-5V25l8.7-5zM21.3 25L30 20l8.7 5v10L30 40l-8.7-5V25zM8.7 45l8.7 5-8.7 5L0 50l8.7-5zm42.6 0L60 50l-8.7 5-8.7-5 8.7-5zM21.3 50L30 45l8.7 5-8.7 5-8.7-5zM30 59l8.7 5L30 69l-8.7-5L30 59z'/%3E%3C/svg%3E" },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    heading: 'Databases and Data Storage',
    icon: 'database',
    skills: [
      { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'SQLite', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg' },
      { name: 'Firebase', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
      { name: 'Supabase', logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%233ECF8E' d='M13.5 21.3c-.5.6-1.5.2-1.5-.6V13h7.3c1 0 1.6 1.1.9 1.9l-6.7 6.4zM10.5 2.7c.5-.6 1.5-.2 1.5.6V11H4.7c-1 0-1.6-1.1-.9-1.9l6.7-6.4z'/%3E%3C/svg%3E" },
      { name: 'DBMS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    heading: 'Cloud, DevOps and Security',
    icon: 'cloud',
    skills: [
      { name: 'AWS EC2/NACL', logo: 'https://raw.githubusercontent.com/gilbarbara/logos/main/logos/aws.svg' },
      { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'Vercel', logo: 'https://raw.githubusercontent.com/gilbarbara/logos/main/logos/vercel-icon.svg' },
      { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'GitHub', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
      { name: 'Linux', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
      { name: 'Gunicorn', logo: 'https://raw.githubusercontent.com/gilbarbara/logos/main/logos/gunicorn.svg' },
    ],
  },
  {
    id: 'ai',
    label: 'AI / ML',
    heading: 'AI, Machine Learning and Computer Vision',
    icon: 'cpu',
    skills: [
      { name: 'Scikit-learn', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg' },
      { name: 'PyTorch', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
      { name: 'XGBoost', logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='5' fill='%231B4FD8'/%3E%3Cpath stroke='%23fff' stroke-width='2.2' stroke-linecap='round' d='M6 6l12 12M18 6L6 18'/%3E%3C/svg%3E" },
      { name: 'OpenCV', logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='6.5' r='4' fill='none' stroke='%23FF3B30' stroke-width='2.5'/%3E%3Ccircle cx='7' cy='16.5' r='4' fill='none' stroke='%2334C759' stroke-width='2.5'/%3E%3Ccircle cx='17' cy='16.5' r='4' fill='none' stroke='%23007AFF' stroke-width='2.5'/%3E%3C/svg%3E" },
      { name: 'YOLOv8', logo: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect x='2' y='2' width='20' height='20' rx='5' fill='%23111827'/%3E%3Crect x='6' y='6' width='12' height='12' rx='2' fill='none' stroke='%233B82F6' stroke-width='2'/%3E%3Ccircle cx='12' cy='12' r='2.5' fill='%2360A5FA'/%3E%3C/svg%3E" },
      { name: 'Gemini API', logo: 'https://raw.githubusercontent.com/gilbarbara/logos/main/logos/google-gemini.svg' },
      { name: 'pdfplumber', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'Fernet Encryption', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'Pandas', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
    ],
  },
]

export const certifications = [
  {
    issuer: 'Google · Coursera',
    name: 'Project Management Professional Certificate',
    url: 'https://coursera.org/share/3c399ef3e000abc17ffdcc9d31010193',
  },
  {
    issuer: 'HackerRank',
    name: 'Software Engineer Intern Certificate',
    url: 'https://www.hackerrank.com/certificates/3ac1a248182e',
  },
  {
    issuer: 'HackerRank',
    name: 'SQL (Advanced)',
    url: 'https://www.hackerrank.com/certificates/fbd3acc21b80',
  },
  {
    issuer: 'IBM · CognitiveClass',
    name: 'Combining Machine Learning and Rules for Cybersecurity',
    url: 'https://courses.cognitiveclass.ai/certificates/926a339c490d4441b8fed422978dd68c',
  },
  {
    issuer: 'IBM · CognitiveClass',
    name: 'Fundamentals of Encryption & Quantum-Safe Techniques',
    url: 'https://courses.cognitiveclass.ai/certificates/88066757edce43f194f2b1763e8e4182',
  },
  {
    issuer: 'Oracle',
    name: 'Cloud Infrastructure AI Foundations Associate',
    url: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=5FCA2B2F700CE3EB6D98CA627A393D9EFC2C534852B949FA4A7A087DC88F3B59',
  },
]

export const profileData = {
  name: 'Sejeeswaran K',
  handle: 'sejeeswarank',
  siteUrl: 'https://sejeeswarank.me',
  email: 'sejeeswaran@gmail.com',
  phone: '+91 8111010133',
  location: 'Tamil Nadu, India',
  githubUrl: 'https://github.com/sejeeswarank',
  linkedinUrl: 'https://www.linkedin.com/in/sejeeswarank',
  resumePdfUrl: '/Sejeeswarank_Resume.pdf',
  roleLine: 'AI & Software Development Engineer',
  seoJobTitle: 'AI & Software Development Engineer',
  availability:
    'Final-year B.E. CSE (Blockchain Technology, Class of 2027) — open to internships and 2027 full-time AI & Software Development Engineer roles.',
  summary:
    'Final-year B.E. Computer Science and Engineering (Blockchain Technology) student at Sathyabama Institute of Science and Technology, graduating in 2027, building full-stack, cloud-deployed applications with interactive dashboard UIs, real-time data pipelines, and relational + NoSQL data design across AI/ML, Blockchain, and Cloud Security.',
  education: [
    {
      institution: 'Sathyabama Institute of Science and Technology',
      location: 'Tamil Nadu, India',
      degree: 'B.E. Computer Science and Engineering (Blockchain Technology)',
      period: '2023 – 2027',
      grade: 'CGPA: 7.82',
    },
    {
      institution: 'SRV Innovative Public School',
      location: 'Rasipuram, Tamil Nadu',
      degree: 'Higher Secondary Schooling (PCM with Computer Science)',
      period: '2023',
      grade: '66.8%',
    },
  ],
  dsaSummary:
    '120+ problems solved on LeetCode — Dynamic Programming, Graph Traversal (DFS/BFS), Hash Tables',
  engineeringPractices: [
    'SDLC',
    'Unit & Integration Testing',
    'REST API Design',
    'Debugging',
    'Code Reviews',
    'Agile Methodologies',
    'Relational & NoSQL Data Design',
  ],
  technicalInterests: [
    {
      title: 'AI/ML & Computer Vision Systems',
      desc: 'Real-time YOLOv8 object detection with LAB-space CLAHE preprocessing, hybrid ML + clinical rule engines, multimodal image forensics, and PDF/tabular extraction pipelines.',
      linkHref: '/projects/geofence-vision',
      linkLabel: 'Explore GeoFence Vision →',
    },
    {
      title: 'Full-Stack & Offline-First Product Engineering',
      desc: 'End-to-end applications spanning encrypted offline SQLite financial ledgers, Next.js 14 TypeScript monorepos, React/Vite dashboards, and FastAPI/Flask services.',
      linkHref: '/projects/kctracker',
      linkLabel: 'Explore KCTracker →',
    },
    {
      title: 'Blockchain & Smart Contract Engineering',
      desc: 'Solidity EVM contracts, cryptographic ECDSA off-chain weather oracles, and immutable security/verdict audit trails verified on Ethereum.',
      linkHref: '/projects/agrichain',
      linkLabel: 'Explore AgriChain →',
    },
    {
      title: 'Cloud & Application Security',
      desc: 'AWS EC2/NACL dual-layer DDoS blocking, AES-256/Fernet credential vaults, PBKDF2-encrypted backups, JWT/Firebase RBAC, and Dockerized deployments.',
      linkHref: '/#blocksafeguard',
      linkLabel: 'See BlockSafeguard →',
    },
  ],
  engineeringPrinciples: [
    {
      title: 'End-to-End Architecture Ownership',
      desc: 'Designing data models, backend APIs, ML or smart-contract engines, and responsive frontends as cohesive systems rather than isolated demos.',
    },
    {
      title: 'Security & Privacy by Default',
      desc: 'Isolating per-user SQLite databases, keeping PDF passwords encrypted at rest with in-memory decryption, and enforcing strict RBAC and token verification.',
    },
    {
      title: 'Testing & Honest Constraints',
      desc: 'Validating critical logic with automated pytest suites (such as 80/80 passing tests in ChronoCare AI) while documenting known scope and operational limits clearly.',
    },
  ],
}