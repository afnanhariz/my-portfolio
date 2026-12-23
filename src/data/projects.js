export const profile = {
  name: "Muhammad Afnan Hariz Bin Abdul Kahar",
  shortName: "Afnan Hariz",
  brandHandle: "afnnhrz.dev",
  status: "Available for Work",
  heroHeadlineTop: "Hi, I’m Afnan",
  heroHeadlineAccent: "Computer Science Graduate",
  tagline: "Networking • Cybersecurity • Data & Software Development",
  heroSummary:
    "IIUM Computer Science graduate backed by hands-on enterprise experience at TM One. Comfortable bridging the gap between infrastructure, data, and code. Ready to contribute across IT, security, or development teams.",
  location: "Bangi, Selangor (Open to Relocation)",
  email: "afnanhariz64@gmail.com",
  phone: "+6019-3268829",
  github: "https://github.com/afnanhariz",
  linkedin: "https://www.linkedin.com/in/afnanhariz",
  portrait: "/images/afnan-portrait.png",
};


export const aboutContent = {
  eyebrow: "A little",
  heading: "About Me",
  paragraphs: [
    "My path into tech started during my foundation year at CFS IIUM Gambang and grew throughout my Bachelor of Computer Science (Honours) at IIUM Gombak, where I specialized in Networking & Cybersecurity.",
    "What drew me to IT is how practical it is, like understanding how networks stay connected, how systems are built, and how data and code can solve everyday problems. I enjoy learning how things work under the hood and finding simpler, more reliable ways to get tasks done.",
    "I’m adaptable, easy to work with, and open to growing across IT operations, networking, cybersecurity, data, or software development.",
  ],
  education: [
    {
      level: "Degree",
      school: "International Islamic University Malaysia (IIUM)",
      program: "B.Sc. Computer Science (Hons.) — Networking & Cybersecurity",
      meta: "2022 – 2026 • Gombak, Selangor • CGPA 3.66",
    },
    {
      level: "Foundation",
      school: "Centre for Foundation Studies, IIUM",
      program: "Foundation in Engineering & Computer Science",
      meta: "2021 – 2022 • Gambang, Pahang • CGPA 3.26",
    },
  ],
};

export const tmOnePhotos = [
  {
    src: "/images/tm-outreach.jpg",
    title: "TM One Unifi Campaign",
    description:
      "Represented TM One with the engineering team during an enterprise and public-sector outreach booth.",
  },
  {
    src: "/images/tm-config.jpg",
    title: "Router Staging & Baseline Setup",
    description:
      "Assembled, staged, and configured baseline settings on 20+ Unifi Air 4G/5G routers under engineer supervision.",
  },
  {
    src: "/images/tm-school-award.jpg",
    title: "Khidmat Bantu Unifi Recognition",
    description:
      "Received a certificate of appreciation from the school acknowledging my contribution to the troubleshooting project.",
  },
  {
    src: "/images/tm-survey.jpg",
    title: "Client Server Room Surveys",
    description:
      "Joined senior engineers across 7 enterprise site visits to observe live network diagnostics and equipment layouts.",
  },
  {
    src: "/images/tm-mdf.jpg",
    title: "MDF & Cabling Inspections",
    description:
      "Assisted in physical site surveys inspecting Main Distribution Frames, cabling routes, and PABX conditions.",
  },
  {
    src: "/images/tm-school-troubleshoot.jpg",
    title: "School Router Troubleshooting",
    description:
      "Supported on-site router diagnostics at a TM One client school, addressing IP conflicts and DNS connectivity issues.",
  }
];

export const projects = [
  {
    id: "malscan-ai",
    index: "01",
    title: "MalScanAI",
    tagline:
      "Static Python malware detector combining AST parsing, heuristics, and machine learning.",
    category: "AI & Security",
    type: "Final Year Project",
    year: "2025 – 2026",
    role: "Co-author (2-person FYP)",
    keyMetric: "97.2% accuracy",
    visualType: "image",
    images: [
      {
        src: "/images/malscan-dashboard.png",
        caption: "Scan dashboard and risk assessment view",
      },
    ],
    liveStatus: "Live",
    summary:
      "A web-based static application security testing (SAST) tool that analyzes raw Python (.py) source files without executing them, returning risk classifications and downloadable scan reports.",
    problem:
      "Manually reviewing untrusted Python scripts takes time, while executing suspicious code directly on a host machine introduces significant security risks.",
    approach:
      "Paired Abstract Syntax Tree (AST) parsing with heuristic behavioral rules and supervised classifiers in Scikit-learn so scripts are screened statically before execution.",
    beforeAfter: {
      before: "Manual code inspection or risky execution in local environments.",
      after: "Automated AST, heuristic, and ML screening with zero file execution.",
    },
    highlights: [
      "Engineered hybrid feature extraction covering control flow, nesting depth, dynamic calls, destructive file patterns, network anomalies, and Base64/high-entropy obfuscation.",
      "Benchmarked 4 classifiers on 1,066 Python files (534 benign, 532 malicious; 80:20 stratified split) using k-fold cross-validation.",
      "Selected Random Forest (97.20% accuracy, 0.9810 precision, 0.9626 recall, 0.9717 F1, 0.9488 ± 0.0236 CV) ahead of Gradient Boosting (96.73%), Logistic Regression (94.39%), and SVM (92.06%).",
      "Validated core workflows across functional tests T-01 to T-05, including rejecting unsupported file types (.txt, .exe), sequential upload stability, and Firebase scan history retrieval.",
    ],
    contribution:
      "Built jointly with Muhammad Uzair Bin Mohammad Zakir under Asst. Prof. Dr. Rizal Bin Mohd. Nor (Project ID: 1569 D, KICT IIUM).",
    cardStack: ["Python", "Flask", "Scikit-learn"],
    techStack: [
      "Python",
      "Flask",
      "Scikit-learn",
      "Pandas",
      "Joblib",
      "Firebase",
      "Bootstrap",
      "JavaScript",
    ],
    githubUrl: "https://github.com/afnanhariz/MALSCAN-AI",
    liveUrl: "https://malscan-ai.onrender.com/",
    liveLabel: "Live Demo",
    liveNote: "Hosted on Render free tier — first load may take ~30–60 seconds.",
  },
  {
    id: "email-ocr-pipeline",
    index: "02",
    title: "Automated Report Processing Pipeline",
    tagline:
      "Python workflow automating daily email fetching, PDF naming, and chart anomaly checks.",
    category: "Automation",
    type: "Internship Initiative",
    year: "2026",
    role: "Solo Developer (TM One)",
    keyMetric: "~30 min saved/day",
    visualType: "pipeline",
    pipelineSteps: [
      { code: "01", label: "IMAP Fetch", detail: "imaplib · date filter" },
      { code: "02", label: "PDF Cleaning", detail: "collision-free names" },
      { code: "03", label: "PDF to Image", detail: "pdf2image · Poppler" },
      { code: "04", label: "OCR Scan", detail: "Tesseract · whitelist" },
      { code: "05", label: "Anomaly Flag", detail: "missing-data alert" },
    ],
    images: [],
    liveStatus: null,
    summary:
      "An end-to-end Python pipeline built during my TM One internship to pull recurring daily network performance reports, standardize filenames, and scan image-based charts for missing-data alerts.",
    problem:
      "Operations staff manually processed approximately 37 daily report emails, downloading PDF attachments, renaming files, and inspecting embedded network performance charts to identify missing-data indicators such as 'No data'.",
    approach:
      "Split the pipeline into two focused scripts: auto_download.py for IMAP retrieval and filename sanitization, and check_graphs.py for rendering report visuals and running OCR inspection.",
    beforeAfter: {
      before: "Manual handling of ~37 emails/day, risking missed or misnamed files.",
      after: "Automated downloads, sanitized naming, and immediate anomaly flags.",
    },
    highlights: [
      "Connects via imaplib and email modules, filtering messages by sender and target date to download attachments without manual sorting.",
      "Strips control characters and invalid path symbols from email subjects to prevent naming collisions and overwrites.",
      "Converts non-selectable PDF charts into high-resolution images (pdf2image / Poppler) and reads status text using pytesseract with character whitelisting.",
      "Keeps credentials and folder paths in environment variables (.env), with all confidential client data excluded from the public repository.",
    ],
    contribution:
      "Self-initiated and built independently during my six-month technical support internship at TM One Terengganu.",
    cardStack: ["Python", "imaplib", "Tesseract OCR"],
    techStack: [
      "Python",
      "imaplib",
      "Tesseract OCR",
      "pytesseract",
      "pdf2image",
      "Poppler",
      "Regex",
      "dotenv",
    ],
    githubUrl:
      "https://github.com/afnanhariz/automated-report-ingestion-pipeline",
    liveUrl: "",
    liveLabel: "",
    liveNote: "",
  },
  {
    id: "enterprise-network-project",
    index: "03",
    title: "Enterprise Network Project",
    tagline:
      "Four-node virtualized setup with Nextcloud, UFW gateway, DHCP, and internal mail.",
    category: "Networking",
    type: "Coursework",
    year: "", // Add exact year if desired
    role: "Lab Build", // Clarify solo vs. team if desired
    keyMetric: "4-node lab",
    visualType: "image",
    images: [
      {
        src: "/images/nextcloud-dashboard.png",
        caption: "Self-hosted Nextcloud dashboard running via Docker Compose",
      },
    ],
    liveStatus: null,
    summary:
      "A four-node virtualized enterprise network lab integrating containerized cloud storage, perimeter firewall rules, DHCP provisioning, and internal mail services.",
    problem:
      "Enterprise networks require coordinated core services—storage, addressing, mail, and controlled ingress—rather than standalone applications.",
    approach:
      "Separated core functions across four virtual nodes, running Nextcloud and MariaDB in Docker Compose behind a UFW gateway alongside DHCP and mail servers.",
    beforeAfter: null,
    highlights: [
      "Deployed Nextcloud paired with MariaDB using Docker Compose for self-hosted team storage.",
      "Configured a UFW firewall/gateway node restricting inbound access to ports 22 (SSH), 80 (HTTP), and 443 (HTTPS).",
      "Provisioned ISC DHCP and Postfix/Dovecot mail services on Ubuntu Server, validated from a separate client VM.",
      "Published sanitized configuration files to document the architecture without exposing secrets.",
    ],
    contribution: "",
    cardStack: ["Docker Compose", "UFW", "Ubuntu Server"],
    techStack: [
      "Docker Compose",
      "Nextcloud",
      "MariaDB",
      "Ubuntu Server",
      "UFW",
      "ISC DHCP",
      "Postfix",
      "Dovecot",
    ],
    // Double-check exact repo slug on GitHub
    githubUrl: "https://github.com/afnanhariz/enterprise-network-project",
    liveUrl: "",
    liveLabel: "",
    liveNote: "",
  },
  {
    id: "el-mino-dapp",
    index: "04",
    title: "El Mino Halal Supply Chain",
    tagline:
      "Role-based Ethereum tracking dApp with MetaMask auth and QR batch verification.",
    category: "Web & Web3",
    type: "Coursework",
    year: "2025 – 2026",
    role: "Frontend & Web3 Integration",
    keyMetric: "6 actor roles",
    visualType: "image",
    images: [
      {
        src: "/images/elmino-ui.png",
        caption: "Role-based React interface and consumer verification view",
      },
    ],
    liveStatus: null,
    summary:
      "Three-tier decentralized application for CSCI 4312 (Blockchain and Applications, IIUM) recording immutable halal supply chain custody from production to retail with public QR verification.",
    problem:
      "Halal supply chains span independent stakeholders with fragmented records, leaving consumers with limited ways to verify certification history independently.",
    approach:
      "Connected a React (Vite) frontend to an Ethereum Sepolia Solidity contract via ethers.js and MetaMask, enforcing strict role sequence on-chain.",
    beforeAfter: {
      before: "Fragmented records across producers, certifiers, distributors, and retailers.",
      after: "Shared Sepolia ledger enforcing sequential handoffs and read-only QR checks.",
    },
    highlights: [
      "Enforced sequential custody flow on-chain: Producer → Halal Authority → Distributor → Retailer, with read-only Consumer lookup.",
      "Built dynamic role-based React (Vite) screens with Ethereum Sepolia network checks (chainId: 11155111).",
      "Integrated qrcode.react and a visual lifecycle Process Tracker displaying batch ID, status, and certification hash.",
      "Smart contract logic validated using Hardhat (Mocha & Chai) across 3/3 passing unit test suites for duplicate IDs, transfer order, and one-time certification.",
    ],
    contribution:
      "My work (alongside Muhammad Luqman Bisthamy on smart contracts, Hardhat tests, and Sepolia deployment): React (Vite) frontend architecture, role-based UI views, ethers.js / MetaMask bridge, QR code generator, and consumer Process Tracker.",
    cardStack: ["React", "ethers.js", "Solidity"],
    techStack: [
      "React",
      "Vite",
      "ethers.js",
      "MetaMask",
      "Solidity 0.8.28",
      "Hardhat",
      "Ethereum Sepolia",
      "qrcode.react",
    ],
    // Paste the exact LuqmanBisthamy repository URL when ready
    githubUrl: "",
    liveUrl:
      "https://sepolia.etherscan.io/address/0x8cB4eEED072293230E1B8aA4eAE429E9bd5B79C1",
    liveLabel: "View Contract",
    liveNote: "Deployed on Ethereum Sepolia Testnet.",
  },
  {
    id: "networking-concept-project",
    index: "05",
    title: "Networking Concept Project",
    tagline:
      "Multi-department VLAN, OSPF, HSRP, VoIP, and DMZ architecture blueprint.",
    category: "Networking",
    type: "Coursework",
    year: "2024 – 2025",
    role: "Team Contributor (CSCI 4330)",
    keyMetric: "6 VLAN zones",
    visualType: "topology",
    topologyRows: [
      { id: "VLAN 10", name: "Management" },
      { id: "VLAN 20 / 30", name: "LAN & WLAN" },
      { id: "VLAN 70", name: "VoIP / ePhone" },
      { id: "VLAN 90 / 199", name: "Servers & Unused" },
    ],
    topologyFoot: "OSPF · HSRP · LACP · Cisco ASA · DMZ",
    images: [],
    liveStatus: null,
    summary:
      "Enterprise network design and simulation documentation for CSCI 4330 (IIUM), modeling segmented departmental LANs, VoIP telephony, Server Room, and DMZ zones for WealthWise Investment Company.",
    problem:
      "A multi-department firm (Admin, Finance, HR, Marketing, ICT) required isolated internal traffic, redundant gateways, telephony, and separated public-facing servers.",
    approach:
      "Planned dual-path OSPF routing and HSRP gateways across six VLANs, LACP trunks, Cisco ASA security zones, and an itemized hardware bill of materials.",
    beforeAfter: null,
    highlights: [
      "Segmented infrastructure across VLAN 10 (Management), 20 (LAN), 30 (WLAN), 70 (VoIP), 90 (Server), and 199 (unused/blackhole ports).",
      "Designed redundancy with OSPF dynamic routing, HSRP virtual gateways, LACP Port-Channel trunks, PortFast, and BPDU Guard.",
      "Documented Cisco ASA interface security levels, NAT, ACLs, VoIP (ePhone / DHCP pool), and hardware cost comparisons.",
      "Recorded practical simulation constraints encountered when implementing DHCP and DMZ buffers in GNS3 versus Packet Tracer.",
    ],
    contribution:
      "7-member group project (Semester 1, 2024/2025, KICT IIUM) supervised by Dr. Zainab Senan Mahmod Attar Bashi.",
    cardStack: ["Cisco IOS", "OSPF / HSRP", "VLANs"],
    techStack: [
      "Cisco IOS",
      "OSPF",
      "HSRP",
      "VLANs",
      "LACP",
      "VoIP",
      "Cisco ASA",
      "Packet Tracer",
      "GNS3",
    ],
    githubUrl: "https://github.com/afnanhariz/networking-concept-project",
    liveUrl: "",
    liveLabel: "",
    liveNote: "",
  },
  {
    id: "portfolio-website",
    index: "06",
    title: "Personal Developer Portfolio",
    tagline:
      "Interactive React + Vite portfolio featuring custom sliders, filterable project cards, and case-study modals.",
    category: "Web & Web3",
    type: "Personal Project",
    year: "2026",
    role: "Solo Developer & Designer",
    keyMetric: "Custom UI & SPA",
    visualType: "image", // Switch to "image" after saving /images/portfolio-preview.png
    repoLabel: "Personal Portfolio (React + Vite)",
    repoCaption: "GitHub repo & live link coming after launch",
    images: [
      {
        src: "/images/portfolio-preview.png",
        caption: "Interactive portfolio and 3x2 project showcase",
      },
    ],
    liveStatus: null,
    summary:
      "A responsive single-page portfolio built with React and Vite to present my projects, TM One internship experience, education, and credentials in one structured site—designed with custom UI interactions instead of heavy third-party carousel or component libraries.",
    problem:
      "Standard resumes flatten technical work into static bullet points, making it hard to show system visuals, workflow logic, or the real context behind academic and internship projects.",
    approach:
      "Structured all content inside a single data layer (src/data/projects.js) and built modular React components with custom CSS3 layouts, interactive galleries, and keyboard-accessible case-study modals.",
    beforeAfter: {
      before: "Static PDF resume links with limited room for screenshots or build notes.",
      after: "Interactive web showcase with visual previews, filter tabs, and shareable project links.",
    },
    highlights: [
  "Stored profile details, education, experience, projects, credentials, skills, and activities in a single structured file for easy updates across a clear, single-page layout.",
  "Added a smooth reload entrance animation and a floating 3D profile card featuring a glowing purple frame, subtle scan effect, mouse-tracked tilt and glare, and a click-to-spin flip.",
  "Built a cross-fading photo slideshow beside the bio and a button-free horizontal experience gallery with hover nudges, click-and-drag scrolling, fading peeking edges, and progress pills.",
  "Created a responsive project grid (3, 2, and 1 columns) with category filtering, dark-purple cards, and clean visual diagrams for projects without screenshots.",
  "Implemented smooth open/close transitions, keyboard navigation (Esc and arrow keys), focus restoration, scroll locking, multi-image paging, Before/After comparisons, and shareable direct links with copy confirmation.",
  "Organized certificates, technical skills, and activities into clean tabs with compact activity cards and an animated lightbox that lets visitors switch between summary views and verification proof.",
  ],
    contribution:
      "Designed, structured, and built independently in React + Vite. Planned for public GitHub hosting and static deployment on Vercel/Netlify once finalized.",
    cardStack: ["React", "Vite", "CSS3"],
    techStack: [
      "React",
      "Vite",
      "JavaScript (ES6+)",
      "CSS3 (Grid & Flexbox)",
      "HTML5",
      "Inline SVG",
      "Git",
      "GitHub",
    ],
    githubUrl: "",
    liveUrl: "",
    liveLabel: "",
    liveNote:
      "Repository and live URL will be linked here once the site is published to GitHub.",
  },
];

export const activities = [
  {
    title: "Gotong Royong Mahasiswa Untuk Semua 2.0",
    org: "PERMATA UIAM × DBSB x MPS",
    role: "Assistant Program Manager",
    date: "Oct 2025",
    image: "/images/act-gotong-royong.jpg",
    description:
      "Lead a community cleanup along the main roads entering and exiting IIUM with student volunteers and sponsored from DBSB and MPS, handling event flow, logistics, and task distribution.",
  },
  {
    title: "Annual Grand Dinner PERMATA",
    org: "PERMATA UIAM",
    role: "Assistant Program Manager",
    date: "Sep 2025",
    image: "/images/act-grand-dinner.jpg",
    description:
      "Served as Assistant Program Manager for PERMATA UIAM's Annual Grand Dinner under the Bureau of Protocol, supporting overall programme coordination and execution.",
  },
  {
    title: "Liga Anak Negeri 2.0",
    org: "PERMATA UIAM",
    role: "Program Coordinator",
    date: "May 2025",
    image: "/images/act-liga-anak-negeri.jpg",
    description:
      "Coordinated the futsal segment, match schedules, competition format, rules and regulations, and participant flow for an annual IIUM inter-state sports event bringing together Malaysian state representatives.",
  },
  {
    title: "Training of Trainers",
    org: "PERMATA UIAM",
    role: "Special Task",
    date: "Apr 2025",
    image: "/images/act-special-task.jpg",
    description:
      "Supported Special Task duties for PERMATA UIAM's Training of Trainers programme, assisting with preparation, logistics, and on-ground coordination to keep each session running smoothly.",
  },
  {
    title: "Majlis Berbuka Puasa Anak Terengganu",
    org: "KPATD • MAEPS Serdang",
    role: "Volunteer",
    date: "Mar 2025",
    image: "/images/act-berbuka.jpg",
    description:
      "Volunteered at the Terengganu diaspora iftar gathering at MAEPS Serdang—assisting with venue setup, guest greeting, food service, and smooth on-ground event flow.",
  },
  {
    title: "PERMATA Excel Workshop",
    org: "PERMATA UIAM",
    role: "Catering",
    date: "May 2025", 
    image: "/images/act-excel-workshop.jpg",
    description:
      "Managed catering arrangements for PERMATA UIAM's Excel Workshop—supporting refreshment preparation, setup, and distribution for participants and facilitators throughout the programme.",
  },
  {
    title: "PERMATA LinkedIn Clinic",
    org: "PERMATA UIAM",
    role: "Protocol & Public Relations",
    date: "Dec 2024",
    image: "/images/act-protocol.jpg",
    description:
      "Supported a student workshop on building and enhancing LinkedIn profiles by preparing official VIP invitations, managing VIP communications, and ushering guests according to protocol standards.",
  },
  {
    title: "Induction Day",
    org: "PERMATA UIAM",
    role: "Special Task",
    date: "Nov 2024",
    image: "/images/act-induction-day.jpg",
    description:
      "Supported Special Task duties for PERMATA UIAM's Induction Day, assisting with event setup, logistics, ad-hoc operational tasks, and smooth on-ground coordination.",
  },
];

export const certificates = [
  {
    title: "Rector's List Award",
    issuer: "Kulliyyah of ICT, IIUM",
    date: "Oct 2026",
    skills:
      "Graduated with CGPA 3.66 (Honours) and earned Dean's List recognition across 6 semesters.",
    credential: "Academic Distinction",
    image: "/images/cert-rector-list.png",
    proofImage: "/images/cert-rectors-list-proof.png",
    proofCaption:
      "Excerpt from official IIUM result slip (Session 2025/2026, Sem 3) confirming Rector's List status, CGPA 3.66, and graduation date (8 Oct 2026). Full transcript available upon request.",
    previewHint: "View official proof",
    verifyUrl: "",
  },
  {
    title: "CCNA: Enterprise Networking, Security, and Automation",
    issuer: "Cisco Networking Academy",
    date: "July 2025",
    skills: "Enterprise security, WAN architecture, network automation fundamentals",
    credential: "Verified • International Islamic University Malaysia",
    image: "/images/cert-ccna-ensa.png",
    verifyUrl: "", // Optional: paste Credly or Cisco link if available
  },
  {
    title: "CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco Networking Academy",
    date: "March 2025",
    skills: "VLAN configuration, routing protocols, wireless LAN, switch security",
    credential: "Verified • International Islamic University Malaysia",
    image: "/images/cert-ccna-srwe.png",
    verifyUrl: "",
  },
  {
    title: "Intermediate Python",
    issuer: "DataCamp",
    date: "March 2024",
    skills: "Data structures, pandas, matplotlib, loops, and logic flows",
    credential: "Statement of Accomplishment #33,520,949",
    image: "/images/cert-datacamp-intermediate.png",
    verifyUrl: "",
  },
  {
    title: "Introduction to Python",
    issuer: "DataCamp",
    date: "March 2024",
    skills: "Python fundamentals, syntax, lists, functions, and numpy",
    credential: "Statement of Accomplishment #33,258,736",
    image: "/images/cert-datacamp-intro.png",
    verifyUrl: "",
  },
  {
    title: "Computer Architecture & PC Assembly Workshop",
    issuer: "Kulliyyah of Information and Communication Technology",
    date: "2023",
    skills: "Computer Architecture and PC assembly workshop",
    credential: "Hands-on training Completion",
    image: "/images/cert-pc-assembly-workshop.jpg",
    verifyUrl: "",
  },
];

export const skillGroups = [
  {
    category: "Programming & Web",
    tracks: ["data", "security"],
    items: ["Python", "Java", "HTML", "CSS", "JavaScript", "React", "React", "Vite", "Flask", "Bootstrap", "SQL", "Firebase"],
  },
  {
    category: "Data Analytics & AI",
    tracks: ["data"],
    items: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Tesseract OCR"],
  },
  {
    category: "Networking",
    tracks: ["security"],
    items: ["Routing & Switching", "VLAN Segmentation", "Cisco IOS CLI (SSH / PuTTY)", "Cisco Packet Tracer"],
  },
  {
    category: "Cybersecurity",
    tracks: ["security"],
    items: ["Wireshark", "Kali Linux", "OSINT (Open-Source Intelligence)", "Autopsy"],
  },
  {
    category: "Productivity & Reporting",
    tracks: ["data"],
    items: ["Microsoft Excel (VLOOKUP, Pivot Tables)", "Word", "PowerPoint", "Google Sheets", "Google Docs"],
  },
];