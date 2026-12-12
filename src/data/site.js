import { SERVICE_PAGES } from "./pages";
/* ==================================================================
   ALL WEBSITE TEXT LIVES HERE
   Change a word, number or phone here and every section updates.
   Lines marked  // TODO  are demo placeholders: replace with the
   client's real details before going live.
   ================================================================== */

export const COMPANY = {
  name: "B M Structural Engineering Solutions",
  short: "BMSES",
  motto: ["Experience", "Dedication", "Excellence"],
  slogan: "Shaping the future of steel.",
  tagline: "Turnkey pre-engineered buildings, structural steel, roofing and solar structures, designed, fabricated and installed by one team.",
  phone: "+91 99001 62497",
  phoneHref: "tel:+919900162497",
  whatsapp: "919900162497",
  email: "balamurugan@bmstructural.in",
  website: "www.bmstructural.in",
  websiteHref: "https://www.bmstructural.in",
  hours: "Mon – Sat · 9:30 AM – 6:30 PM", // TODO confirm working hours
  office: "No. 26/2, Ground Floor, Behind Gangamma Temple, Jalahalli, Bengaluru – 560013",
  contactPerson: { name: "M.N Balamurugan", role: "BE Civil, MBA" },
  social: {
    linkedin: "#", // TODO
    youtube: "#", // TODO
    instagram: "#", // TODO
    facebook: "#", // TODO
  },
};

/* Header menu. Items with `children` open a dropdown.
   TODO: point each sub-link at its own page or section once it exists
   (for now they scroll to the nearest section on this page). */
/* Header menu (same items, same order in the footer "Quick links").
   Services children are built from SERVICE_PAGES in data/pages.js. */
export const NAV = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Company Profile", href: "/about/company-profile" },
      { label: "Certificates", href: "/about/certificates" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: SERVICE_PAGES.map((x) => ({ label: x.title, href: `/services/${x.slug}` })),
  },
  { label: "Gallery", href: "/gallery" },
  {
    label: "Projects",
    href: "/projects",
    children: [
      { label: "Completed Projects", href: "/projects/completed" },
      { label: "Ongoing Projects", href: "/projects/ongoing" },
    ],
  },
  { label: "Clientele", href: "/clientele" },
  { label: "Contact", href: "/contact" },
];

/* Turnkey services (from the company's own service list).
   img = photo from /public/projects/ */
export const SERVICES = [
  {
    key: "peb",
    title: "Pre-Engineered Buildings (PEB)",
    text: "Warehouses, factories and industrial sheds, designed, fabricated and erected as complete turnkey buildings.",
    points: ["Design & detailing", "Fabrication & erection", "Turnkey delivery"],
    img: "/projects/warehouse-frames-sm.webp",
  },
  {
    key: "fabrication",
    title: "Structural Fabrication & Civil Construction",
    text: "Structural steel fabrication together with the civil works around it, from foundations to finished floors.",
    points: ["Foundations & pedestals", "Steel fabrication", "Civil works"],
    img: "/projects/plant-structure-sm.webp",
  },
  {
    key: "steel",
    title: "Steel Structural Engineering",
    text: "All kinds of steel structures: MS trusses, MS girders and MS tubular structures for any span or load.",
    points: ["MS truss", "MS girder", "MS tubular"],
    img: "/projects/truss-erection-sm.webp",
  },
  {
    key: "roofing",
    title: "All Kinds of Roofing Sheets",
    text: "Supply and fixing of roofing and cladding sheets, with turbo ventilators, skylights and accessories.",
    points: ["Roof & wall sheets", "Ventilators", "Re-roofing"],
    img: "/projects/roof-sheeting-sm.webp",
  },
  {
    key: "solar",
    title: "Solar Structural Fabrication & Installation",
    text: "Rooftop and ground-mount solar module structures, fabricated and installed to suit the site.",
    points: ["Rooftop structures", "Ground-mount", "Installation"],
    img: "/projects/rooftop-solar-sm.webp",
  },
];

/* design codes shown in the top bar and quality strip */
export const STANDARDS = ["IS 800:2007", "IS 875", "MBMA", "AISC 360"]; // TODO confirm

export const HERO = {
  eyebrow: "Pre-Engineered Steel Buildings",
  titleA: "Steel structures,",
  titleB: "engineered to rise faster.",
  spec: [
    { k: "Clear span", v: "24.0 m" },
    { k: "Eave height", v: "8.0 m" },
    { k: "Roof slope", v: "1 : 10" },
    { k: "Bay spacing", v: "6.0 m" },
    { k: "Cladding", v: "0.47 mm AZ150" },
  ],
};

/* TODO: replace with the client's real figures */
export const STATS = [
  { value: 15, suffix: "+", label: "Years of experience" },
  { value: 30, suffix: "+", label: "Major clients" },
  { value: 15, suffix: " Lakhs", label: "Sq ft roofed in one job (Geltec)" },
  { value: 180, suffix: " ft", label: "Maha Pyramid, 180 × 180 ft" },
];

export const ABOUT = {
  title: "Shaping the future of steel.",
  text: [
    "With more than 15 years of rich experience in structural fabrication, design and building erection across Bangalore and other parts of India, B M Structural Engineering Solutions (BMSES) builds special structures and all kinds of roofing solutions for industrial, residential and commercial clients.",
    "Our qualified engineers, designers, quality controllers and R&D team stay in close touch with every client to deliver exactly what is needed, within budget. Led by M.N Balamurugan (BE Civil, MBA), we are an Accredited Structural Consultant for Fabrication and Roofing Sheet for Aditya Birla Hindalco Industries Limited.",
  ],
  points: [
    "Pre-fabricated structures & warehouses",
    "Pyramids, polycarbonate domes, atriums & skylights",
    "Hangars & industrial sheds",
    "All kinds of roofing solutions",
  ],
};

export const SOLUTIONS = [
  {
    key: "warehouse",
    title: "Warehouses & Logistics", quote: "PEB building",
    text: "Column-free storage halls with high eaves, dock canopies and racking-ready floors.",
    art: { spans: 1, eave: 0.62, canopy: true },
  },
  {
    key: "factory",
    title: "Factories with Cranes", quote: "PEB building",
    text: "Production buildings with crane runways from 5 T to 50 T and mezzanine floors.",
    art: { spans: 1, eave: 0.72, crane: true },
  },
  {
    key: "multispan",
    title: "Multi-Span Buildings", quote: "PEB building",
    text: "Large-footprint plants with interior columns where clear spans are not required.",
    art: { spans: 2, eave: 0.55 },
  },
  {
    key: "cold",
    title: "Cold Storage", quote: "PEB building",
    text: "Insulated PUF panel envelopes that hold temperature and cut energy bills.",
    art: { spans: 1, eave: 0.5, insulated: true },
  },
  {
    key: "commercial",
    title: "Showrooms & Workshops", quote: "PEB building",
    text: "Glazed frontages, service bays and branded façades on a steel frame.",
    art: { spans: 1, eave: 0.48, glazed: true },
  },
  {
    key: "special",
    title: "Canopies & Special Structures", quote: "Steel structure",
    text: "Fuel stations, parking sheds, walkways and complex structural steel.",
    art: { spans: 1, eave: 0.42, openSides: true, canopy: true },
  },
];

/* PEB anatomy (3D exploded view in sections/Anatomy.jsx).
   Order = bottom to top. cam = camera angle used when a system is selected. */
export const ANATOMY = [
  {
    key: "foundation",
    title: "Anchor Bolts & Footings",
    text: "Templates and anchor bolts set into RCC pedestals so the frame lands exactly where it was drawn.",
    spec: "Pre-set templates · grouted base plates",
    facts: [["Bolt grade", "4.6 / 8.8"], ["Tolerance", "± 3 mm"], ["Base plate", "Grouted"]],
    cam: { orbit: 0.55, height: 9, radius: 70 },
  },
  {
    key: "primary",
    title: "Primary Frame",
    text: "Tapered built-up columns and rafters, sized member by member so steel sits only where the loads are.",
    spec: "Built-up I-sections · E350 / E250 plate",
    facts: [["Steel", "E350 / E250"], ["Clear span", "Up to 90 m"], ["Connections", "HSFG bolted"]],
    cam: { orbit: 0.9, height: 22, radius: 80 },
  },
  {
    key: "secondary",
    title: "Secondary Members",
    text: "Cold-formed Z and C purlins and girts carry the roof and wall sheeting back to the frames.",
    spec: "Z / C sections · Z275 galvanised",
    facts: [["Profile", "Z & C"], ["Coating", "Z275"], ["Spacing", "1.2 – 1.8 m"]],
    cam: { orbit: 1.15, height: 34, radius: 78 },
  },
  {
    key: "bracing",
    title: "Bracing System",
    text: "Rod, cable or angle X-bracing in roof and walls that keeps the building stiff against wind and seismic loads.",
    spec: "Rod / angle bracing · portal bracing",
    facts: [["Type", "Rod / angle"], ["Location", "Roof & walls"], ["Resists", "Wind & seismic"]],
    cam: { orbit: 0.35, height: 30, radius: 76 },
  },
  {
    key: "roof",
    title: "Roof Sheeting",
    text: "Colour-coated Galvalume profiles with standing seam or screw-down fixing, skylights and insulation options.",
    spec: "0.47 – 0.60 mm · AZ150 coating",
    facts: [["Thickness", "0.47 – 0.60 mm"], ["Coating", "AZ150"], ["Fixing", "Standing seam"]],
    cam: { orbit: 1.0, height: 46, radius: 84 },
  },
  {
    key: "wall",
    title: "Wall Cladding",
    text: "Profiled sheets, PUF panels or masonry up to dado height, with louvers, doors and windows framed in.",
    spec: "Sheet / PUF / masonry combinations",
    facts: [["Options", "Sheet / PUF"], ["Dado", "Masonry option"], ["Openings", "Framed in"]],
    cam: { orbit: 1.55, height: 16, radius: 82 },
  },
  {
    key: "accessories",
    title: "Accessories",
    text: "Ridge ventilators, turbo vents, gutters, downpipes, flashing, rolling shutters and walkways.",
    spec: "Ventilation · drainage · access",
    facts: [["Ventilation", "Ridge & turbo"], ["Drainage", "Gutters & pipes"], ["Access", "Rolling shutters"]],
    cam: { orbit: 0.2, height: 40, radius: 86 },
  },
];

export const PROCESS = [
  { t: "Consultation", d: "We understand the use, loads, site and budget, and agree the brief." },
  { t: "Design & Engineering", d: "Structural analysis, 3D model and GA drawings for approval." },
  { t: "Detailing", d: "Shop drawings and bills of material for every member and bolt." },
  { t: "Procurement", d: "Plates, coils and sheets from certified mills, with test reports." },
  { t: "Fabrication", d: "CNC cutting, automated welding, shot blasting and painting." },
  { t: "Quality Check", d: "Dimensional, weld and coating inspection before dispatch." },
  { t: "Dispatch & Erection", d: "Sequenced delivery and erection by our own crews." },
  { t: "Handover", d: "Final inspection, as-built drawings and maintenance guidance." },
];

export const COMPARISON = {
  rows: [
    ["Construction time", "30 – 50% faster: designed, fabricated & erected in parallel", "Slower, sequential site work"],
    ["Structural weight", "Optimised tapered sections, lighter frames", "Uniform heavy sections"],
    ["Clear span", "Column-free spans up to 90 m", "Limited spans, more columns"],
    ["Foundation cost", "Lighter loads, smaller footings", "Heavier, costlier foundations"],
    ["Future expansion", "Bolt-on bays at the end walls", "Difficult and expensive"],
    ["Quality control", "Factory-made under controlled conditions", "Depends on site conditions"],
  ],
};

export const INDUSTRIES = [
  { icon: "warehouse", t: "Logistics & 3PL" },
  { icon: "car", t: "Automotive" },
  { icon: "pill", t: "Pharma & Cold Chain" },
  { icon: "wheat", t: "Food & Agri" },
  { icon: "zap", t: "Power & Energy" },
  { icon: "server", t: "Data Centres" },
  { icon: "bag", t: "Retail & E-commerce" },
  { icon: "fuel", t: "Fuel & Infrastructure" },
];

/* Selected projects: photos supplied by the client (/public/projects/).
   img = card photo, full = large photo in the detail popup.
   TODO: add client name / location / size for each project if available. */
export const PROJECTS = [
  { cat: "Pyramids & Domes", title: "Pyramid Structure Interior", img: "/projects/pyramid-interior-sm.webp", full: "/projects/pyramid-interior.webp", text: "Meditation pyramid interior with Hindalco Everlast aluminium roofing and acoustic panel work.", scope: ["Structural fabrication", "Aluminium roofing", "Acoustic panels"] },
  { cat: "Pyramids & Domes", title: "Meditation Pyramid", img: "/projects/pyramid-statue-sm.webp", full: "/projects/pyramid-statue.webp", text: "Large pyramid structure with aluminium roofing, built for a pyramid spiritual trust.", scope: ["Steel structure", "Roofing sheets", "Painting"] },
  { cat: "Pyramids & Domes", title: "White Pyramid Structure", img: "/projects/pyramid-white-sm.webp", full: "/projects/pyramid-white.webp", text: "Pyramid building in steel with full roof cladding and entrance portals.", scope: ["Pyramid structure", "Roof cladding", "Flashings"] },
  { cat: "Pyramids & Domes", title: "Green Pyramid Centre", img: "/projects/pyramid-green-sm.webp", full: "/projects/pyramid-green.webp", text: "Pyramid meditation centre with colour-coated roofing and an entrance canopy.", scope: ["Steel structure", "Colour-coated sheets", "Canopy"] },
  { cat: "PEB & Industrial", title: "Factory Frames with EOT Crane", img: "/projects/factory-frames-sm.webp", full: "/projects/factory-frames.webp", text: "Tall factory building frames with roof trusses and an overhead crane.", scope: ["Columns & trusses", "Crane girder", "Erection"] },
  { cat: "PEB & Industrial", title: "Large Warehouse Interior", img: "/projects/warehouse-interior-sm.webp", full: "/projects/warehouse-interior.webp", text: "Wide warehouse with steel columns, roof sheeting and natural light panels.", scope: ["Steel structure", "Roof sheeting", "Skylights"] },
  { cat: "Roofing", title: "Metal Roof with Turbo Ventilators", img: "/projects/roof-ventilators-sm.webp", full: "/projects/roof-ventilators.webp", text: "Large metal roof with ridge ventilation and turbo ventilators.", scope: ["Roof sheets", "Ventilators", "Accessories"] },
  { cat: "Steel Structures", title: "Curved Roof Shed", img: "/projects/curved-roof-shed-sm.webp", full: "/projects/curved-roof-shed.webp", text: "Curved steel roof shed on tubular columns.", scope: ["Curved rafters", "Roof sheeting", "Erection"] },
  { cat: "PEB & Industrial", title: "Factory Roof Structure", img: "/projects/factory-roof-interior-sm.webp", full: "/projects/factory-roof-interior.webp", text: "Long factory bay with steel roof framing over RCC columns.", scope: ["Roof steel", "Purlins", "Roof sheeting"] },
  { cat: "Steel Structures", title: "Industrial Building Cladding", img: "/projects/cladding-building-sm.webp", full: "/projects/cladding-building.webp", text: "Multi-storey industrial building with steel trusses and wall cladding.", scope: ["Trusses", "Wall cladding", "Glazing frames"] },
  { cat: "PEB & Industrial", title: "Industrial Shed with EOT Crane", img: "/projects/crane-plant-sm.webp", full: "/projects/crane-plant.webp", text: "Long-span portal frames with crane runway and overhead travelling crane.", scope: ["Primary & secondary steel", "Crane runway beams", "Roof sheeting"] },
  { cat: "PEB & Industrial", title: "Warehouse Frame Erection", img: "/projects/warehouse-frames-sm.webp", full: "/projects/warehouse-frames.webp", text: "Multi-bay warehouse frames erected and aligned, ready for purlins and sheeting.", scope: ["Portal frames", "Bracing", "Erection"] },
  { cat: "Steel Structures", title: "Arched Truss Hangar", img: "/projects/arched-hangar-sm.webp", full: "/projects/arched-hangar.webp", text: "Clear-span arched roof truss structure with full-width opening.", scope: ["Arched MS trusses", "Roof sheeting", "Erection"] },
  { cat: "Steel Structures", title: "Long-Span Roof Truss Erection", img: "/projects/truss-erection-sm.webp", full: "/projects/truss-erection.webp", text: "Large MS roof trusses lifted into place with mobile cranes.", scope: ["MS truss fabrication", "Crane lifting", "Alignment"] },
  { cat: "PEB & Industrial", title: "Production Hall with Crane Girder", img: "/projects/production-hall-sm.webp", full: "/projects/production-hall.webp", text: "Production building with crane girders and clad walls.", scope: ["Primary frames", "Crane girder", "Cladding"] },
  { cat: "PEB & Industrial", title: "Warehouse, Ready for Handover", img: "/projects/warehouse-complete-sm.webp", full: "/projects/warehouse-complete.webp", text: "Finished warehouse interior with sheeted roof, skylights and clear floor.", scope: ["Turnkey PEB", "Roof & wall sheeting", "Finishing"] },
  { cat: "Steel Structures", title: "Conveyor Gallery & Trestles", img: "/projects/conveyor-gallery-sm.webp", full: "/projects/conveyor-gallery.webp", text: "Elevated steel conveyor gallery on tubular trestles for an industrial plant.", scope: ["MS tubular gallery", "Trestles", "Painting"] },
  { cat: "Steel Structures", title: "Heavy Structural Steel Plant", img: "/projects/plant-structure-sm.webp", full: "/projects/plant-structure.webp", text: "Multi-level structural steel framework for plant equipment.", scope: ["Heavy fabrication", "Multi-level frames", "Erection"] },
  { cat: "Pyramids & Domes", title: "Pyramid Roof Structure", img: "/projects/pyramid-sm.webp", full: "/projects/pyramid.webp", text: "Landmark pyramid-shaped steel structure with full roof cladding.", scope: ["Special steel structure", "Roof cladding", "Flashings"] },
  { cat: "Roofing", title: "Roof Sheeting & Ventilators", img: "/projects/roof-sheeting-sm.webp", full: "/projects/roof-sheeting.webp", text: "Metal roof sheeting with turbo ventilators across a large industrial roof.", scope: ["Roof sheets", "Turbo ventilators", "Accessories"] },
  { cat: "Solar", title: "Rooftop Solar Structure", img: "/projects/rooftop-solar-sm.webp", full: "/projects/rooftop-solar.webp", text: "Solar module mounting structure fabricated and installed on a building roof.", scope: ["Module structure", "Fabrication", "Installation"] },
  { cat: "Solar", title: "Ground-Mount Solar Structure", img: "/projects/ground-solar-sm.webp", full: "/projects/ground-solar.webp", text: "Elevated ground-mount solar structure on site-built foundations.", scope: ["Ground-mount frames", "Foundations", "Installation"] },
];

export const PROMISE = [
  "Engineered for speed",
  "Built to last",
  "Factory precision",
  "Safety first",
  "On-time handover",
  "One team, end to end",
];

export const FAQS = [
  {
    q: "What is a pre-engineered building (PEB)?",
    a: "A PEB is a steel building whose frames, purlins, sheeting and accessories are designed and manufactured in a factory, then bolted together on site. Each member is sized to its load, so the building uses less steel and goes up much faster than a conventional structure.",
  },
  {
    q: "How long does a PEB project take?",
    a: "A typical 20,000 – 50,000 sq ft building takes about 8 – 14 weeks from drawing approval to handover, depending on size, crane requirements and site readiness. Fabrication runs in parallel with your civil foundations, which is where most of the time is saved.",
  },
  {
    q: "What is the maximum clear span you can build?",
    a: "We design clear-span frames up to about 90 m. Beyond the economical range, a multi-span layout with interior columns usually gives a lighter, more cost-effective building.",
  },
  {
    q: "Can the building take an overhead crane?",
    a: "Yes. We design crane runway beams, brackets and the main frames for EOT cranes, typically from 5 T up to 50 T, and coordinate the rail and crane installation.",
  },
  {
    q: "Do you handle civil work and foundations?",
    a: "We supply the foundation design, anchor-bolt layout and templates for every project, and can take up civil works as part of a turnkey contract.",
  },
  {
    q: "Can the building be extended later?",
    a: "Yes. End walls can be designed as expandable, so new bays bolt on to the existing frames with minimal disruption to operations.",
  },
];

export const QUOTE_TYPES = ["PEB building", "Steel structure", "Roofing sheets", "Solar structure", "Fabrication & civil", "Other"];

/* "Watch it rise" scroll section: 10 build stages.
   t = stage name · h = headline · d = description · k/v = fact chip
   shot = camera move shown on screen · cam = camera position for the stage
   (orbit = angle around the building, radius = distance, height = camera height,
    targetY/targetZ = point looked at; camEnd = where the camera drifts to
    by the end of the stage, for pans and orbits) */
export const RISE = [
  {
    t: "Blueprint",
    shot: "Top view",
    h: "Every great structure starts with a plan",
    d: "Column grid, bay spacing and setting-out are fixed on paper first, so every bolt on site has a place waiting for it.",
    k: "Column grid",
    v: "24 m × 48 m",
    cam: { orbit: 0, radius: 3, height: 118, targetY: 0, targetZ: 0 },
  },
  {
    t: "Engineering",
    shot: "Top view tilting to isometric",
    h: "Engineered with precision",
    d: "The full building is modelled in 3D and checked for wind, seismic and crane loads before a single plate is cut.",
    k: "Design codes",
    v: "IS 800 · IS 875 · MBMA",
    cam: { orbit: 0.75, radius: 96, height: 58, targetY: 3, targetZ: 0 },
  },
  {
    t: "Foundation",
    shot: "Top view dropping to ground level",
    h: "Strong foundation, zero compromise",
    d: "RCC pedestals and templated anchor bolts are cast exactly to the grid, ready to receive the steel.",
    k: "Setting-out tolerance",
    v: "± 3 mm",
    cam: { orbit: 0.95, radius: 72, height: 6, targetY: 1, targetZ: 0 },
  },
  {
    t: "Columns",
    shot: "Low angle",
    h: "Primary framing begins",
    d: "Tapered built-up columns are lifted, plumbed and bolted to the anchor bolts, frame line by frame line.",
    k: "Typical pace",
    v: "1 frame line / day",
    cam: { orbit: 0.45, radius: 58, height: 2.5, targetY: 7, targetZ: 0 },
  },
  {
    t: "Portal frames",
    shot: "Side elevation",
    h: "Portal frames take shape",
    d: "Rafters are lifted as complete halves and bolted at haunch and ridge, closing each portal frame.",
    k: "Connections",
    v: "HSFG 8.8 bolts",
    cam: { orbit: 0.08, radius: 92, height: 9, targetY: 5, targetZ: 0 },
  },
  {
    t: "Secondary framing",
    shot: "Three-quarter orbit",
    h: "Purlins, girts & bracing",
    d: "Galvanised Z and C sections tie the frames together, and X-bracing locks the structure against wind and seismic loads.",
    k: "Coating",
    v: "Z275 galvanised",
    cam: { orbit: 0.7, radius: 88, height: 30, targetY: 4, targetZ: 0 },
    camEnd: { orbit: 1.5 },
  },
  {
    t: "Roof sheeting",
    shot: "Aerial top view",
    h: "Roof that weathers it all",
    d: "Colour-coated Galvalume sheets are laid and fixed over the purlins, sealing the building from the top down.",
    k: "Roof sheet",
    v: "0.47 mm AZ150",
    cam: { orbit: 1.7, radius: 30, height: 135, targetY: 0, targetZ: 0 },
  },
  {
    t: "Wall cladding",
    shot: "Side view, panning",
    h: "Walls built to last",
    d: "Profiled sheets or PUF panels are fixed to the girts, with openings framed in for doors, windows and louvers.",
    k: "Options",
    v: "Sheet / PUF panel",
    cam: { orbit: 4.712, radius: 78, height: 9, targetY: 5, targetZ: -16 },
    camEnd: { targetZ: 16 },
  },
  {
    t: "Finishing",
    shot: "Low angle to close-up",
    h: "Details that define quality",
    d: "Gutters, downpipes, ridge ventilators, flashings, shutters and the crane go in, then everything is torque-checked.",
    k: "Final check",
    v: "Bolt torque & alignment",
    cam: { orbit: 6.63, radius: 62, height: 3, targetY: 6, targetZ: 0 },
    camEnd: { radius: 46, height: 10, targetY: 7, targetZ: 12 },
  },
  {
    t: "Complete",
    shot: "Wide orbit",
    h: "Built by BMSES",
    d: "Designed, fabricated and erected by one team, handed over with as-built drawings and ready for operations.",
    k: "Delivered with",
    v: "As-built drawings",
    cam: { orbit: 8.6, radius: 130, height: 42, targetY: 2, targetZ: 0 },
    camEnd: { orbit: 9.9 },
  },
];
