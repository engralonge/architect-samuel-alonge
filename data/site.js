// Crystal Stairs Ltd — site content.
// Source of truth: owner-confirmed answers (Dec 2026) and the Crystal Stairs Ltd company
// profile 2025/2026 (project pages 72-89, staff section, services from the JV profile p267-268).
// Never add contract sums, accounts, CAC director/shareholder data, CVs or certificates here.

export const company = {
  name: "Crystal Stairs Ltd",
  legalName: "Crystal Stairs Limited",
  descriptor: "Architecture & Project Management, Abuja",
  tagline: "Chartered Architects · Contract Managers · Procurement Specialists",
  established: "1999",
  rcNumber: "RC 353914",
  arcon: "AFR/1543",
  acan: "ACA/A.002/23",
  story: [
    "Crystal Stairs Ltd is an Abuja-based architectural, contract management and procurement consultancy. Our studio brings together architects and project professionals with specialties in design outcomes, ethical procurement, contract management and structures.",
    "We marry creative architectural design with sustainable materials and procurement processes, delivering functional and affordable solutions that take cognizance of local cultures, materials and financial resources.",
    "Our team has worked on worship, public, healthcare, commercial and residential projects across Nigeria, from the 100,000-seat Dunamis Glory Dome to regulatory headquarters and private residences."
  ],
  principles: [
    { title: "Organised, intelligent buildings", copy: "A design framework driven by sophistication and the aspirations of a new generation of intelligent, organised buildings." },
    { title: "Excellence and simplicity", copy: "Projects that stand for excellence and simplicity, beauty and order, with innovative and sustainable outcomes." },
    { title: "Designed for people", copy: "Designs that live in the hearts and imaginations of people and cultures, with cutting-edge innovation." }
  ]
};

export const contactDetails = {
  email: "crystalstairsltd.ng@gmail.com",
  emails: ["crystalstairsltd.ng@gmail.com", "Stairways2023@gmail.com"],
  phone: "+2349050000040",
  phoneDisplay: "+234 905 000 0040",
  phones: [
    { href: "+2349050000040", display: "+234 905 000 0040", note: "Mobile & WhatsApp" },
    { href: "+2342092915190", display: "+234 209 291 5190", note: "Office" }
  ],
  whatsapp: "2349050000040",
  addressLines: ["1 Audu Ogbe Street", "Off Mike Akhigbe Way", "Jabi District, Abuja 900108"],
  address: "1 Audu Ogbe Street, Off Mike Akhigbe Way, Jabi District, Abuja 900108",
  postBox: "PO Box 7967",
  mapEmbed: "https://www.google.com/maps?q=1%20Audu%20Ogbe%20Street%2C%20Off%20Mike%20Akhigbe%20Way%2C%20Jabi%2C%20Abuja%20900108&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=1%20Audu%20Ogbe%20Street%2C%20Off%20Mike%20Akhigbe%20Way%2C%20Jabi%2C%20Abuja"
};

export const shareImage = {
  src: "/images/share-image.png", width: 1200, height: 630,
  alt: "Crystal Stairs Ltd — Architecture & Project Management, Abuja"
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about-us" },
  { label: "Team", href: "/people" },
  { label: "Contact", href: "/contact" }
];

export const credentials = [
  { label: "Registered company", value: "RC 353914", note: "Incorporated 1999" },
  { label: "ARCON registered firm", value: "AFR/1543", note: "Architects Registration Council of Nigeria" },
  { label: "ACAN member firm", value: "ACA/A.002/23", note: "Association of Consulting Architects Nigeria" },
  { label: "Practice Lead", value: "NIA · ARCON · MCIP", note: "Arc. Samuel Alonge — NIA M2682, ARCON F/2656, Chartered Institute of Procurement (UK)" }
];

export const partners = [
  {
    name: "BDT International Limited",
    note: "Crystal Stairs Ltd works in association with BDT International Limited on selected projects."
  }
];

export const clients = [
  "Dunamis International Gospel Centre",
  "Zenith Medical & Kidney Centre",
  "Nigerian Upstream Petroleum Regulatory Commission (NUPRC, formerly DPR)",
  "Nigerian Financial Intelligence Unit (NFIU)",
  "Nigerian Content Development & Monitoring Board (NCDMB)",
  "Federal Ministry of Finance",
  "Origin Tech Group"
];

export const services = [
  {
    number: "01",
    slug: "pre-contract",
    title: "Pre-Contract Services",
    copy: "We design, plan and develop concepts into construction drawings and technical working documents based on each client's requirements and brief.",
    points: [
      "Design briefs, concepts and construction drawings",
      "Economic surveys and reports: site costs, construction costs, viability and cash flow",
      "Inputs to the client's overall budget estimate"
    ]
  },
  {
    number: "02",
    slug: "design",
    title: "Architectural & Allied Design",
    copy: "Comprehensive architectural services from design brief to post-contract and construction drawings, including specialised interior design and design audits.",
    points: ["Development of design briefs", "Interior design and design audits", "Post-contract and construction drawings"]
  },
  {
    number: "03",
    slug: "procurement",
    title: "Contract Management & Procurement",
    copy: "Sustainable procurement management from contract inception to award, with tender documentation for building and engineering works.",
    points: ["Procurement from inception to contract award", "Tender documents for buildings and engineering works", "Tender reports: suitability, accuracy and completeness of bids"]
  },
  {
    number: "04",
    slug: "project-management",
    title: "Project Management & Post-Contract",
    copy: "We protect the brief on site — negotiating and documenting contracts during construction and leading site visits, technical and policy meetings.",
    points: ["Contract negotiation and documentation", "Site visits, technical and policy meetings", "Coordination of consultants and allied services"]
  },
  {
    number: "05",
    slug: "interiors",
    title: "Interiors, Furnishing & Spatial Planning",
    copy: "Interior design services and furnishing contracts, spatial planning and equipment, delivered alongside construction and infrastructure services.",
    points: ["Interior design & furnishing contracts", "Spatial planning and equipment", "Construction & infrastructure services"]
  }
];

export const processSteps = [
  { title: "Brief & feasibility", copy: "Define purpose, site realities, budget direction and stakeholders, with economic surveys where they help the decision." },
  { title: "Design & documentation", copy: "Develop concepts into coordinated architectural drawings, specifications and working documents." },
  { title: "Procurement & tender", copy: "Prepare tender documents, run sustainable procurement and advise on bids through to contract award." },
  { title: "Project management", copy: "Coordinate consultants and contractors, run site and technical meetings and protect quality to handover." }
];

export const consultationTypes = [
  "Architectural design",
  "Project management",
  "Procurement & contract management",
  "Interior design & furnishing",
  "Worship or assembly building",
  "Healthcare facility",
  "Public or institutional building",
  "Commercial development",
  "Private residence"
];

// Order matters for filters; empty sectors are hidden automatically.
export const projectSectors = ["All", "Worship", "Healthcare", "Public", "Commercial", "Residential", "Concepts"];

const img = (slug, name, width, height, alt, kind = "Rendering") => ({ src: `/images/projects/${slug}/${name}.webp`, width, height, alt, kind });

const gloryDomeLegacy = [
  { src: "/legacy/assets/glory-dome-aerial.png", alt: "Aerial view of the Dunamis Glory Dome and its gold roof", width: 721, height: 384, kind: "Photograph" },
  { src: "/legacy/assets/glory-dome-entrance.png", alt: "Dunamis Glory Dome entrance with red-carpeted stairs", width: 723, height: 340, kind: "Photograph" },
  { src: "/legacy/assets/glory-dome-exterior.png", alt: "Dunamis Glory Dome exterior with arched facade", width: 722, height: 343, kind: "Photograph" }
];

export const projects = [
  {
    slug: "dunamis-glory-dome",
    title: "Dunamis Glory Dome",
    sector: "Worship",
    type: "Auditorium",
    location: "Airport Road, Abuja",
    client: "Dunamis International Gospel Centre",
    year: "2019",
    period: "2015–2019",
    status: "Completed",
    capacity: "100,000 seats",
    role: "Architect / Chairman, Design and Building Committee (Arc. Samuel Alonge)",
    scope: "Development of the briefs, concepts and plans; coordination of teams and allied services at pre-contract and contract stages.",
    summary: "A 100,000-seat auditorium for the Dunamis International Gospel Centre on Airport Road, Abuja — designed and built between 2015 and 2019.",
    featured: true,
    enquiryType: "Worship or assembly building",
    images: [
      img("dunamis-glory-dome", "aerial-wide", 950, 432, "Aerial view of the Dunamis Glory Dome with its gold roof and surrounding car parks", "Photograph"),
      ...gloryDomeLegacy
    ]
  },
  {
    slug: "zenith-medical-kidney-centre",
    title: "Zenith Medical & Kidney Centre",
    sector: "Healthcare",
    type: "Hospital — transplant complex",
    location: "Apo District, Abuja",
    client: "Zenith Medical & Kidney Centre",
    year: "2026",
    period: "Appointed 2022",
    status: null,
    role: "Project Manager — appointed for the construction of the Transplant Complex",
    scope: "Professional project-management services for the construction of the Transplant Complex, liaising with the other appointed consultants.",
    summary: "Crystal Stairs Ltd was appointed Project Manager for the construction of the Zenith Medical & Kidney Centre's Transplant Complex in Abuja.",
    featured: true,
    enquiryType: "Healthcare facility",
    images: [img("zenith-medical-kidney-centre", "exterior", 1080, 598, "Rendering of the Zenith Medical & Kidney Centre building with a rooftop helipad")]
  },
  {
    slug: "nuprc-headquarters",
    title: "NUPRC (DPR) Headquarters",
    sector: "Public",
    type: "Headquarters building",
    location: "Central Business District, Abuja",
    client: "Nigerian Upstream Petroleum Regulatory Commission (formerly DPR)",
    year: "2025",
    period: "2018–2024",
    status: null,
    role: "Project Manager / Procurement Specialist",
    scope: "Procurement of pre- and post-contract services, design brief development, contract administration and management, and facilitation with the Bureau of Public Procurement.",
    summary: "Headquarters for the Nigerian Upstream Petroleum Regulatory Commission in Abuja's Central Business District, with project management and procurement led by our team.",
    featured: true,
    enquiryType: "Public or institutional building",
    images: [img("nuprc-headquarters", "street-view", 1010, 721, "Rendering of the NUPRC headquarters with a curved glazed tower")]
  },
  {
    slug: "nuprc-national-laboratory",
    title: "National Laboratory (NUPRC)",
    sector: "Public",
    type: "Laboratory complex",
    location: "Owerri, Imo State",
    client: "Nigerian Upstream Petroleum Regulatory Commission (formerly DPR)",
    year: "2025",
    period: "2019",
    status: null,
    role: "Architect / Project Manager",
    scope: "Design responsibilities, brief development and coordination of the appointment of allied consultancy services.",
    summary: "A national laboratory campus for NUPRC in Owerri, planned around courtyard laboratory blocks, an auditorium and support buildings.",
    enquiryType: "Public or institutional building",
    images: []
  },
  {
    slug: "nfiu-headquarters",
    title: "NFIU Headquarters",
    sector: "Public",
    type: "Headquarters building",
    location: "Three Arms Zone, Abuja",
    client: "Nigerian Financial Intelligence Unit",
    year: "2024",
    period: null,
    status: null,
    role: null,
    scope: null,
    summary: "Headquarters building for the Nigerian Financial Intelligence Unit in Abuja's Three Arms Zone.",
    enquiryType: "Public or institutional building",
    images: [img("nfiu-headquarters", "street-view", 1135, 863, "Rendering of the NFIU headquarters entrance with palm-lined forecourt")]
  },
  {
    slug: "ncdmb-headquarters",
    title: "National Content (NCDMB) Headquarters",
    sector: "Public",
    type: "High-rise headquarters",
    location: "Yenagoa, Bayelsa State",
    client: "Nigerian Content Development & Monitoring Board",
    year: "2020",
    period: "2015–2020",
    status: null,
    role: "Project Manager",
    scope: "Project management across all stakeholders, procurement of pre- and post-contract services, coordination of allied services, contract documentation and policy/technical meetings.",
    summary: "The Nigerian Content Development & Monitoring Board's headquarters tower in Yenagoa.",
    enquiryType: "Public or institutional building",
    images: [img("ncdmb-headquarters", "tower-at-dusk", 862, 1041, "NCDMB headquarters tower lit at dusk", "Photograph")]
  },
  {
    slug: "finance-headquarters",
    title: "Federal Ministry of Finance Headquarters",
    sector: "Public",
    type: "Government office building",
    location: "Central Business District, Abuja",
    client: "Federal Ministry of Finance",
    year: "2010",
    period: "2003–2009 (Phases I & II); 2013–2015 (rehabilitation)",
    status: null,
    floorArea: "30,000 m²",
    role: "Architect / Contract Administrator (Phases I & II); Project Manager (rehabilitation, Phase 1)",
    scope: "Design brief, concept, preliminary and working drawings, specifications and post-contract coordination; later rehabilitation scheduling, contract administration and supervision.",
    summary: "Design, development and supervision of the 30,000 m² Federal Ministry of Finance headquarters in Abuja, and its later rehabilitation.",
    enquiryType: "Public or institutional building",
    images: [img("finance-headquarters", "exterior", 980, 515, "Federal Ministry of Finance headquarters seen from the street", "Photograph")]
  },
  {
    slug: "lords-garden-masterplan",
    title: "The Lord's Garden Masterplan",
    sector: "Worship",
    type: "100-hectare masterplan",
    location: "Airport Road, Abuja",
    client: "Dunamis International Gospel Centre",
    year: "2019",
    period: "2015",
    status: null,
    role: "Architect / Planner",
    scope: "Concept and planning of the entire layout, coordination of allied services and development-control regulations.",
    summary: "Masterplan for the 100-hectare Lord's Garden development of the Dunamis International Gospel Centre.",
    enquiryType: "Worship or assembly building",
    images: [img("lords-garden-masterplan", "site-layout", 806, 927, "Masterplan drawing of the Lord's Garden site layout", "Drawing")]
  },
  {
    slug: "eagle-centre",
    title: "The Eagle Centre",
    sector: "Commercial",
    type: "Office development",
    location: "Airport Road, Abuja",
    client: "Dunamis International Gospel Centre",
    year: "2026",
    period: "2019–2026",
    status: "Proposed",
    role: "Lead Architect",
    scope: "Design services.",
    summary: "A proposed office development for the Dunamis International Gospel Centre on Airport Road, Abuja.",
    enquiryType: "Commercial development",
    images: [img("eagle-centre", "approach", 1024, 576, "Rendering of the proposed Eagle Centre office building")]
  },
  {
    slug: "revenue-centre",
    title: "The Revenue Centre",
    sector: "Commercial",
    type: "Office building",
    location: "Ibrahim Dasuki Way, Sokoto",
    client: null,
    year: "2025",
    period: "2022–2025",
    status: null,
    role: "Architect / Project Manager",
    scope: "Procurement services, contract documentation and brief development, and design responsibilities.",
    summary: "A multi-storey office building on Ibrahim Dasuki Way, Sokoto.",
    enquiryType: "Commercial development",
    images: [img("revenue-centre", "street-view", 1213, 774, "Rendering of The Revenue Centre with glazed facade and car park")]
  },
  {
    slug: "kado-mall",
    title: "Kado Mall",
    sector: "Commercial",
    type: "Retail mall",
    location: "Kado, Abuja",
    client: null,
    year: "2026",
    period: null,
    status: "Proposed",
    role: null,
    scope: null,
    summary: "A proposed retail mall in Kado, Abuja, with a sweeping roof canopy and roof terraces.",
    enquiryType: "Commercial development",
    images: [img("kado-mall", "aerial", 824, 450, "Aerial rendering of the proposed Kado Mall")]
  },
  {
    slug: "victoria-heights",
    title: "Victoria Heights",
    sector: "Residential",
    type: "Residential building",
    location: "Wuye District, Abuja",
    client: null,
    year: "2018–2020",
    period: "2018–2020",
    status: null,
    role: "Architect",
    scope: "Design responsibilities, procurement and design coordination.",
    summary: "A contemporary residential building off Babafemi Ogundipe Boulevard, Wuye, Abuja.",
    enquiryType: "Private residence",
    images: [
      img("victoria-heights", "night-exterior", 1024, 768, "Victoria Heights exterior lit at night", "Photograph"),
      img("victoria-heights", "living-room", 830, 421, "Victoria Heights living room with feature ceiling lighting", "Photograph"),
      img("victoria-heights", "stair-hall", 802, 421, "Victoria Heights stair hall with glass balustrade", "Photograph"),
      img("victoria-heights", "lounge", 830, 419, "Victoria Heights lounge", "Photograph")
    ]
  },
  {
    slug: "villa-turaki",
    title: "Villa Turaki",
    sector: "Residential",
    type: "Villa",
    location: "Ibrahim Dasuki Way, Sokoto",
    client: null,
    year: "2022",
    period: "2021–2022",
    status: null,
    role: "Architect / Project Manager",
    scope: "Design, design audit and project-management services; coordination of allied services and procurement management.",
    summary: "A private villa in Sokoto with arcaded white elevations and a paved forecourt.",
    enquiryType: "Private residence",
    images: [img("villa-turaki", "forecourt", 1024, 768, "Villa Turaki arcaded facade and paved forecourt", "Photograph")]
  },
  {
    slug: "private-villa-asokoro",
    title: "Private Villa, Asokoro",
    sector: "Residential",
    type: "Private residence",
    location: "Asokoro, Abuja",
    client: null,
    year: "2020",
    period: null,
    status: null,
    role: null,
    scope: null,
    summary: "A classical private villa with a colonnaded entrance in Asokoro, Abuja.",
    enquiryType: "Private residence",
    images: [img("private-villa-asokoro", "garden-elevation", 1079, 910, "Private villa in Asokoro with colonnaded entrance and garden", "Photograph")]
  },
  // Design concepts: renders without published client or location (owner instruction).
  {
    slug: "food-hub-concept",
    title: "Food Hub & Distribution Centre",
    sector: "Concepts",
    type: "Design concept — commercial / logistics",
    concept: true,
    summary: "A design concept for a two-storey food hub with a glazed atrium, cantilevered roof and an orange framed showcase volume over a covered loading zone.",
    enquiryType: "Commercial development",
    images: [
      img("food-hub-concept", "aerial", 2165, 1200, "Aerial rendering of the food hub concept with roof-mounted solar panels and landscaped grounds"),
      img("food-hub-concept", "street-view", 1080, 602, "Street rendering of the food hub concept with glazed atrium"),
      img("food-hub-concept", "corner-view", 1080, 602, "Corner rendering of the food hub concept with orange framed facade")
    ]
  },
  {
    slug: "fertility-centre-concept",
    title: "Fertility Centre",
    sector: "Concepts",
    type: "Design concept — healthcare",
    concept: true,
    summary: "A design concept for a specialist fertility clinic, combining bold colour blocks with a perforated circular-pattern facade and a shaded roof terrace.",
    enquiryType: "Healthcare facility",
    images: [
      img("fertility-centre-concept", "street-elevation", 439, 290, "Rendering of the fertility centre concept street elevation"),
      img("fertility-centre-concept", "corner-view", 439, 287, "Corner rendering of the fertility centre concept"),
      img("fertility-centre-concept", "perforated-facade", 361, 235, "Rendering of the perforated circular-pattern facade"),
      img("fertility-centre-concept", "aerial", 361, 233, "Aerial rendering of the fertility centre concept and its roof terrace")
    ]
  },
  {
    slug: "terrace-housing-concept",
    title: "Terrace Housing",
    sector: "Concepts",
    type: "Design concept — residential",
    concept: true,
    summary: "A design concept for three-storey terrace homes with recessed balconies, soft-toned facades and landscaped shared courts.",
    enquiryType: "Private residence",
    images: [
      img("terrace-housing-concept", "street-elevation", 1080, 596, "Rendering of the terrace housing concept street elevation"),
      img("terrace-housing-concept", "approach", 1080, 572, "Rendering of the terrace housing concept approach"),
      img("terrace-housing-concept", "corner-view", 1080, 605, "Corner rendering of the terrace housing concept")
    ]
  },
  {
    slug: "contemporary-residence-concept",
    title: "Contemporary Residence",
    sector: "Concepts",
    type: "Design concept — residential",
    concept: true,
    summary: "A design concept for a contemporary residence with deep white frames, timber screens, planted terraces and full-height glazing.",
    enquiryType: "Private residence",
    images: [
      img("contemporary-residence-concept", "perspective", 457, 438, "Perspective rendering of the contemporary residence concept"),
      img("contemporary-residence-concept", "front-elevation", 459, 435, "Front elevation rendering of the contemporary residence concept")
    ]
  }
].map((project) => ({ ...project, image: project.images[0]?.src || null }));

export const featuredProjects = projects.filter((project) => project.featured);

export const heroSlides = [
  { ...projects[0].images[0], title: "Dunamis Glory Dome", view: "Abuja", href: "/projects/dunamis-glory-dome" },
  { ...projects[1].images[0], title: "Zenith Medical & Kidney Centre", view: "Abuja", href: "/projects/zenith-medical-kidney-centre" },
  { ...projects[2].images[0], title: "NUPRC Headquarters", view: "Abuja", href: "/projects/nuprc-headquarters" }
];

export const people = [
  { name: "Samuel Akins Alonge", role: "Practice Lead", profession: "Architect & Procurement Specialist", memberships: ["NIA (M2682)", "ARCON (F/2656)", "Chartered Institute of Procurement, UK (MCIP)"] },
  { name: "Adesoye Olufunmilayo Adeoye", role: "Principal Architect / Construction Manager", profession: "Architect, Construction Manager & Data Scientist", memberships: ["Full Member, NIA", "Chartered Member, ARCON"] },
  { name: "Aderopo Mark Joseph", role: "Design Manager", profession: "Architect", memberships: ["Full Member, NIA", "Full Member, ARCON"] },
  { name: "Raphael Akinbodewa", role: "Senior Architect", profession: "Architect", memberships: ["Associate Member, NIA"] },
  { name: "Eyen Imoh Mercy", role: "Human Resources & Practice Manager", profession: "Human Resources Professional", memberships: ["Chartered Institute of Personnel Management of Nigeria (CIPMN)"] },
  { name: "Oyekunle Oyelakin", role: "Corporate Development Manager", profession: "Business Development", memberships: ["Registered Member, Nigeria Institute of Marketing (NIM)"] }
];

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/crystalstairs_ltd/" }
];
