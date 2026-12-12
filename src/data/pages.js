/* ------------------------------------------------------------------
   Content for the inner pages (services, certificates, clientele,
   gallery). Edit text here; the pages update automatically.
   Images come from /public/projects/ (x.webp = large, x-sm.webp = card).
   TODO: replace placeholder photos with real product photos when available.
------------------------------------------------------------------- */

const P = (n) => ({ img: `/projects/${n}-sm.webp`, full: `/projects/${n}.webp` });

/* Services & products (shown in the header "Services" menu, /services and
   /services/<slug>). group: "Service" or "Product". */
export const SERVICE_PAGES = [
  {
    slug: "fabrication-erection",
    cover: "/services/fabrication-erection.webp",
    group: "Service",
    title: "Fabrication & Erection",
    short: "Structural steel fabricated in our yard and erected on site by our own crews.",
    hero: "/projects/truss-erection.webp",
    ...P("truss-erection"),
    intro: [
      "We fabricate columns, rafters, trusses, girders, purlins and platforms to approved shop drawings, then erect them on site with our own riggers, welders and cranes.",
      "Every member is cut, welded, cleaned and painted before dispatch, marked to the erection drawing, and bolted or welded in sequence so your site stays safe and on programme.",
    ],
    features: [
      "Shop drawings & bill of materials",
      "Cutting, drilling, welding & assembly",
      "Surface preparation & primer / enamel painting",
      "Marked, sequenced dispatch to site",
      "Crane erection, alignment & bolt tightening",
      "Safety supervision throughout erection",
    ],
    specs: [
      ["Materials", "MS plates, ISMB / ISMC / ISA sections, pipes & tubes"],
      ["Joints", "Bolted (HSFG / MS) and site-welded connections"],
      ["Finish", "Primer + enamel / epoxy paint, or galvanised"],
      ["Erection", "Mobile cranes, chain pulleys & scaffolding"],
    ],
    applications: ["Industrial sheds", "Warehouses", "Factory buildings", "Mezzanine floors", "Crane girders", "Platforms & walkways"],
    gallery: ["truss-erection", "crane-plant", "warehouse-frames", "production-hall"],
  },
  {
    slug: "civil-contractor-aluminium-sheet",
    cover: "/services/civil-aluminum-sheets.webp",
    group: "Service",
    title: "Civil Contractor – Aluminium Sheet",
    short: "Civil works with aluminium sheet roofing and cladding, completed by one contractor.",
    hero: "/projects/roof-sheeting.webp",
    ...P("roof-sheeting"),
    intro: [
      "As a civil contractor we take up foundations, plinths, flooring and allied works together with aluminium sheet roofing and wall cladding, so one team is responsible for the whole building.",
      "Aluminium sheets are light, rust-free and long-lasting, which makes them a good choice for coastal areas, chemical plants and buildings that need low maintenance.",
    ],
    features: [
      "Foundations, pedestals & anchor bolts",
      "Plinth, flooring & drainage works",
      "Aluminium sheet roofing & side cladding",
      "Ridges, flashings, gutters & down-take pipes",
      "Skylights & ventilators",
      "Leak-proof fixing with sealed fasteners",
    ],
    specs: [
      ["Sheet", "Plain / colour-coated aluminium, trapezoidal or corrugated"],
      ["Thickness", "As per design (e.g. 0.50 – 1.00 mm)"],
      ["Fixing", "Self-drilling screws with EPDM washers"],
      ["Civil", "RCC foundations, plinth beams, PCC / trimix flooring"],
    ],
    applications: ["Factory & warehouse roofs", "Coastal buildings", "Chemical & fertiliser plants", "Re-roofing of old sheds"],
    gallery: ["roof-sheeting", "warehouse-complete", "arched-hangar", "production-hall"],
  },
  {
    slug: "tubular-structures",
    cover: "/services/tubular-strucutre.webp",
    group: "Service",
    title: "Tubular Structures",
    short: "Light, strong pipe and hollow-section structures for long spans and feature roofs.",
    hero: "/projects/pyramid.webp",
    ...P("pyramid"),
    intro: [
      "Tubular structures use round pipes and square / rectangular hollow sections. They carry load efficiently, look clean, and are ideal for long-span roofs, canopies, walkways and architectural frames.",
      "We design, fabricate and erect tubular trusses, space frames, pyramids and conveyor galleries in MS or galvanised tubes.",
    ],
    features: [
      "Tubular roof trusses & arched trusses",
      "Space frames & pyramid roofs",
      "Canopies, porches & walkways",
      "Conveyor galleries & pipe racks",
      "Precise profile cutting & full-penetration welds",
      "Painted or hot-dip galvanised finish",
    ],
    specs: [
      ["Sections", "CHS pipes, SHS / RHS hollow sections"],
      ["Grades", "YST 210 / 310 / 355 (IS 1161, IS 4923)"],
      ["Spans", "Designed to suit, including clear long spans"],
      ["Finish", "Primer + paint or galvanised"],
    ],
    applications: ["Auditoriums & halls", "Entrance canopies", "Petrol station canopies", "Conveyor galleries", "Atriums & skylights"],
    gallery: ["pyramid", "conveyor-gallery", "arched-hangar", "truss-erection"],
  },
  {
    slug: "pyramid-structures",
    cover: "/services/pyramidstructure.webp",
    group: "Service",
    title: "Pyramid Structures",
    short: "Meditation pyramids and pyramid buildings in steel, including the world's biggest meditation pyramid.",
    hero: "/projects/pyramid-statue.webp",
    ...P("pyramid-statue"),
    intro: [
      "Pyramids are our speciality. BMSES carried out the structural fabrication, Hindalco Everlast aluminium roofing, welded mesh, painting and acoustic panel work for the Maheshwara Maha Pyramid at Kadthal, Hyderabad: 180 ft × 180 ft, the biggest meditation pyramid in the world.",
      "The Pyramid Spiritual Trust, Hyderabad has authorised BMSES to undertake structural fabrication, roofing sheet and acoustical work for all pyramid structures under the Pyramid Spiritual Societies Movement, in India and abroad.",
    ],
    features: [
      "Pyramid design in TATA rectangular hollow sections",
      "Structural fabrication & erection",
      "Hindalco Everlast aluminium roofing sheets",
      "Welded mesh fixing & painting",
      "Acoustic panel work for interiors",
      "Entrance portals, platforms & finishing",
    ],
    specs: [
      ["Largest built", "180 ft × 180 ft (Maheshwara Maha Pyramid)"],
      ["Structure", "MS / tubular steel, RHS sections"],
      ["Roofing", "Aluminium or colour-coated sheets"],
      ["Interior", "Acoustic panels, lighting provisions"],
    ],
    applications: ["Meditation pyramids", "Spiritual centres", "Convention & yoga halls", "Landmark buildings"],
    gallery: ["pyramid-interior", "pyramid-white", "pyramid-green", "pyramid-statue"],
  },
  {
    slug: "domes-atriums-skylights",
    cover: "/services/polycarbonate-domes-atriums-skylights.webp",
    group: "Service",
    title: "Polycarbonate Domes, Atriums & Skylights",
    short: "Light-filled domes, atrium roofs and skylights in steel and polycarbonate.",
    hero: "/projects/warehouse-interior.webp",
    ...P("warehouse-interior"),
    intro: [
      "We design and build polycarbonate domes, atrium roofs and skylights that bring daylight deep into buildings while keeping out rain and heat.",
      "Each roof is carried on a precisely fabricated steel or tubular frame, with sealed glazing bars and flashings for a leak-free finish.",
    ],
    features: [
      "Polycarbonate domes",
      "Atrium & courtyard roofs",
      "Ridge and roof skylights",
      "Steel / tubular support frames",
      "Aluminium glazing bars & sealing",
      "UV-protected sheets",
    ],
    specs: [
      ["Sheet", "Multiwall or solid polycarbonate"],
      ["Frame", "MS / tubular steel, painted"],
      ["Shapes", "Dome, pyramid, barrel vault, sloped"],
      ["Finish", "Sealed glazing bars & flashings"],
    ],
    applications: ["Malls & lobbies", "Houses & courtyards", "Factories & warehouses", "Schools & institutions"],
    gallery: ["warehouse-interior", "pyramid-interior", "roof-ventilators", "factory-roof-interior"],
  },
  {
    slug: "shuffle",
    cover: "/services/shuffle.webp",
    group: "Product",
    title: "Shuffle",
    short: "Shuffle profile roofing sheet for industrial and commercial roofs.", // TODO confirm
    hero: "/projects/roof-sheeting.webp",
    ...P("roof-sheeting"),
    intro: [
      "Shuffle is a profiled roofing sheet supplied and fixed by BMSES for sheds, warehouses and commercial buildings.", // TODO: confirm product details
      "It is roll-formed from coated steel coil, so it is strong, light and quick to install, with a long service life.",
    ],
    features: ["Roll-formed profile", "Light weight, high strength", "Quick installation", "Range of colours", "Cut to required length", "Supplied with matching accessories"],
    specs: [
      ["Base", "Galvalume / colour-coated steel"], // TODO confirm
      ["Thickness", "Available in standard gauges"],
      ["Length", "Cut to required length"],
      ["Use", "Roofing & wall cladding"],
    ],
    applications: ["Industrial sheds", "Warehouses", "Commercial buildings", "Residential roofs"],
    gallery: ["roof-sheeting", "warehouse-complete", "production-hall", "arched-hangar"],
  },
  {
    slug: "nano",
    cover: "/services/nano.webp",
    group: "Product",
    title: "Nano",
    short: "Nano roofing sheet: a light, durable option for everyday roofs.", // TODO confirm
    hero: "/projects/warehouse-complete.webp",
    ...P("warehouse-complete"),
    intro: [
      "Nano is a roofing sheet supplied and fixed by BMSES, suited to homes, shops and light industrial buildings.", // TODO: confirm product details
      "It combines a coated steel base with a neat profile for a clean, weather-tight roof.",
    ],
    features: ["Weather-tight profile", "Corrosion-resistant coating", "Light & easy to handle", "Range of colours", "Cut to required length", "Supplied with matching accessories"],
    specs: [
      ["Base", "Coated steel"], // TODO confirm
      ["Thickness", "Available in standard gauges"],
      ["Length", "Cut to required length"],
      ["Use", "Roofing & cladding"],
    ],
    applications: ["Homes & terraces", "Shops & showrooms", "Light industrial sheds", "Car parking sheds"],
    gallery: ["warehouse-complete", "roof-sheeting", "rooftop-solar", "production-hall"],
  },
  {
    slug: "touch",
    cover: "/services/touch.webp",
    group: "Product",
    title: "Touch",
    short: "Touch roofing sheet with a smart finish for visible roofs.", // TODO confirm
    hero: "/projects/arched-hangar.webp",
    ...P("arched-hangar"),
    intro: [
      "Touch is a roofing sheet supplied and fixed by BMSES where the roof is on show, such as homes, porches and commercial fronts.", // TODO: confirm product details
      "Its finish keeps colour and looks good for years, while the steel base gives strength.",
    ],
    features: ["Smart, attractive finish", "Long-lasting colour", "Strong steel base", "Range of colours", "Cut to required length", "Supplied with matching accessories"],
    specs: [
      ["Base", "Colour-coated steel"], // TODO confirm
      ["Thickness", "Available in standard gauges"],
      ["Length", "Cut to required length"],
      ["Use", "Roofing & feature cladding"],
    ],
    applications: ["Homes & villas", "Porches & canopies", "Showrooms", "Schools & institutions"],
    gallery: ["arched-hangar", "roof-sheeting", "warehouse-complete", "pyramid"],
  },
  {
    slug: "metal-sheet",
    cover: "/services/metalsheets.webp",
    group: "Product",
    title: "Metal Sheet",
    short: "Colour-coated and plain metal sheets for roofing and wall cladding.",
    hero: "/projects/production-hall.webp",
    ...P("production-hall"),
    intro: [
      "We supply and install metal roofing and cladding sheets in a range of profiles, thicknesses and colours, cut to length for your building.",
      "Metal sheets are quick to fix, need little maintenance and keep the building dry and cool when used with insulation.",
    ],
    features: ["Trapezoidal & corrugated profiles", "Plain or colour-coated", "Cut to required length", "Roof & wall cladding", "Ridges, flashings & gutters", "Optional insulation below sheet"],
    specs: [
      ["Material", "GI / Galvalume / colour-coated steel"],
      ["Thickness", "0.35 – 0.60 mm (TCT), as required"],
      ["Colours", "Standard shade card"],
      ["Fixing", "Self-drilling screws with EPDM washers"],
    ],
    applications: ["Factories", "Warehouses", "Commercial buildings", "Wall cladding", "Compound sheds"],
    gallery: ["production-hall", "warehouse-complete", "roof-sheeting", "crane-plant"],
  },
  {
    slug: "galvalume-sheet-roofing",
    cover: "/services/galvalume-sheet-roofing.webp",
    group: "Product",
    title: "Galvalume Sheet Roofing",
    short: "Aluminium-zinc coated steel roofing that resists rust for decades.",
    hero: "/projects/roof-sheeting.webp",
    ...P("roof-sheeting"),
    intro: [
      "Galvalume is steel coated with an aluminium-zinc alloy. It resists rust far better than plain galvanised sheet and reflects heat, keeping the building cooler.",
      "We supply and install bare and colour-coated Galvalume roofing with all accessories, from new buildings to re-roofing old sheds.",
    ],
    features: ["Aluminium-zinc (AZ) coated steel", "Excellent rust resistance", "Heat-reflective surface", "Bare or colour-coated", "New roofs & re-roofing", "Complete accessories & fixing"],
    specs: [
      ["Coating", "Aluminium-zinc, e.g. AZ150"],
      ["Thickness", "0.35 – 0.60 mm (TCT), as required"],
      ["Profile", "Trapezoidal, cut to length"],
      ["Fixing", "Self-drilling screws with EPDM washers"],
    ],
    applications: ["Industrial roofs", "Warehouses", "Solar-ready roofs", "Re-roofing", "Coastal & humid areas"],
    gallery: ["roof-sheeting", "rooftop-solar", "warehouse-complete", "production-hall"],
  },
];

/* Why choose us (Company Profile page, from the company profile document) */
export const WHY_US = [
  ["Expert design department", "Any complex structure designed in-house, specialising in TATA-make rectangular hollow sections."],
  ["Approved welders", "All our welders are well trained, tested and approved by a competent authority."],
  ["Stage-wise monitoring", "Professionals monitor every project at every stage so it is completed on schedule."],
  ["Total quality management", "High quality standards and a total quality management system on every job."],
  ["Latest machines", "State-of-the-art infrastructure and cutting-edge technology in Bangalore."],
  ["Within your budget", "Our experts stay in touch with you to meet the exact requirement within your budget."],
];

/* Certificates page: documents from the company profile.
   Add more by putting the image in /public/certificates/. */
export const CERTIFICATES = [
  {
    title: "Authorisation Certificate",
    by: "The Pyramid Spiritual Trust, Hyderabad (PSSM)",
    text: "Authorises BMSES to undertake all structural fabrication, roofing sheet and acoustical work for pyramid structures in India and abroad.",
    img: "/certificates/pyramid-trust-authorisation.webp",
  },
  {
    title: "Appreciation Letter: Maha Pyramid",
    by: "The Pyramid Spiritual Trust, Hyderabad · 14.11.2021",
    text: "Maheshwara Maha Pyramid, 180 ft × 180 ft (Aug 2019 – Nov 2021): fabrication, Hindalco aluminium roofing, mesh, painting and acoustic panels.",
    img: "/certificates/pyramid-trust-appreciation.webp",
  },
  {
    title: "Appreciation Letter: Aluminium Roofing",
    by: "Geltec Private Limited, Bangalore",
    text: "Replacement of old metal roofing with new aluminium roofing sheets over 50,000 sq ft (Jan – Oct 2021).",
    img: "/certificates/geltec-appreciation.webp",
  },
];

/* Accreditation shown on the Certificates and Company Profile pages */
export const ACCREDITATION = "Accredited Structural Consultant for Fabrication and Roofing Sheet for Aditya Birla Hindalco Industries Limited.";

/* Clientele page: major projects executed / regular clients (company profile). */
/* Client logos (files in /public/clients/). Key = client name exactly as in CLIENTS. */
const CLIENT_LOGOS = {
  "Silkroad Sugar P Ltd (Sugar Refinery)": "/clients/cecl.webp",
  "Godrej Tyson Foods Ltd.": "/clients/godrej-tyson.webp",
  "Sri Chamundeswari Sugars Ltd.": "/clients/chamundeswari-sugars.webp",
  "Sandeep Lead Alloys Ltd.": "/clients/sandeep-lead-alloys.webp",
  "AS MET Industries": "/clients/asmet.webp",
  "Regional Institute of Co-operative Management": "/clients/ricm.webp",
  "RMS Solar Power Pvt Ltd": "/clients/rms-solar.webp",
  "MSR Constructions": "/clients/msr-constructions.webp",
  "Icon Interiors": "/clients/icon-interiors.webp",
  "Prasaanth Tyres": "/clients/prasaanth-tyres.webp",
  "The Pyramid Spiritual Trust": "/clients/pyramid-spiritual-trust.webp",
  "Khoday India Limited": "/clients/khodays.webp",
  "Geltec Pvt Ltd": "/clients/geltec.webp",
  "Quantum Life Foundation": "/clients/quantum-life.webp",
  "Swami Vivekananda Yoga Anusandhana Samsthana": "/clients/svyasa.webp",
  "Shreans Daga Foundation, Pyramid Spiritual Trust": "/clients/shreans-daga.webp",
  "Nolamba Veerashaiva Sangha": "/clients/nolamba-sangha.webp",
  "Bharat Silks": "/clients/bharat-silks.webp",
  "Grotek Enterprises Pvt Ltd (Unit 2)": "/clients/grotek.webp",
  "Tenneco Federal Mogul Goetze (India) Ltd": "/clients/tenneco-federal-mogul.webp",
  "PITTI Engineering Ltd (Plant I)": "/clients/pitti.webp",
  "Sansu Automotives Pvt Ltd": "/clients/sansu-enterprises.webp",
  "Diamond Enterprises": "/clients/diamond-enterprises.webp",
};
/* white logos that need a dark tile behind them */
const DARK_LOGOS = new Set(["Shreans Daga Foundation, Pyramid Spiritual Trust"]);

export const CLIENTS = [
  ["Godrej Tyson Foods Ltd.", "Hoskote, Bangalore Rural"],
  ["Sri Chamundeswari Sugars Ltd.", "K M Doddi, Mandya"],
  ["Sandeep Lead Alloys Ltd.", "Malur, Karnataka"],
  ["Silkroad Sugar P Ltd (Sugar Refinery)", "Kakinada, Andhra Pradesh"],
  ["AS MET Industries", "Peenya, Bangalore"],
  ["Sansu Automotives Pvt Ltd", "Kolar, Karnataka"],
  ["Regional Institute of Co-operative Management", "Bangalore"],
  ["RMS Solar Power Pvt Ltd", "Bangalore"],
  ["MSR Constructions", "Bangalore"],
  ["Solar-Apps Energy Pvt Ltd", "Bangalore"],
  ["Icon Interiors", "Bangalore"],
  ["Prasaanth Tyres", "Bangalore"],
  ["Anantya, Palace Ground", "Bangalore"],
  ["Diamond Enterprises", "Bangalore"],
  ["The Pyramid Spiritual Trust", "Hyderabad, Telangana"],
  ["Princess Shrine, Palace Ground", "Bangalore"],
  ["Khoday India Limited", "Bangalore"],
  ["Princess Shrine Convention Hall, Palace Ground", "Bangalore"],
  ["Geltec Pvt Ltd", "Attibele, Bangalore"],
  ["Convention Hall", "Channarayapatna, Karnataka"],
  ["Quantum Life Foundation", "Vikarabad, Telangana"],
  ["Swami Vivekananda Yoga Anusandhana Samsthana", "Jigani, Bangalore"],
  ["Balaji Fertilizers", "Kadapa, Andhra Pradesh"],
  ["Shreans Daga Foundation, Pyramid Spiritual Trust", "Kanakpura, Karnataka"],
  ["The Chennai Pyramid Spiritual Trust", "Ramanaickenpet, Tamil Nadu"],
  ["Nolamba Veerashaiva Sangha", "Bengaluru"],
  ["Yuken India Limited", "Malur Taluk, Kolar"],
  ["Bharat Silks", "Bommasandra Industrial Area, Bangalore"],
  ["Grotek Enterprises Pvt Ltd (Unit 2)", "Malur Taluk, Kolar"],
  ["Tenneco Federal Mogul Goetze (India) Ltd", "Yelahanka, Bangalore"],
  ["PITTI Engineering Ltd (Plant I)", "Ranga Reddy District, Telangana"],
].map(([name, place]) => ({ name, place, logo: CLIENT_LOGOS[name] || null, darkLogo: DARK_LOGOS.has(name) }));

/* Architects and structural engineers we work with: [firm, person, logo (optional, in /public/clients/architects/)] */
export const ARCHITECTS = [
  ["Mistry Architects", "Mr. Anand", "/clients/architects/mistry-architects.webp"],
  ["Structural Consultant", "Mr. Shiv Kumar"],
  ["Cauvery Associates", "Mr. Ganesh Shetty", "/clients/architects/cauvery-associates.webp"],
  ["Shuonya Nava Designs Pvt Ltd", "Mr. Chetan", "/clients/architects/shuonya-nava.webp"],
  ["Gowthamy Engineering Service", "Mr. Ramaniah", "/clients/architects/gowthamy.webp"],
  ["Studio Alaya Projects Pvt Ltd", "Mrs. Lavannya Goradia", "/clients/architects/studio-alaya.webp"],
  ["Bharathi Prem Associates, LEED AP", "Mrs. Bharathi Prem"],
  ["Creative Concepts Architects & Interior", "Mrs. Rekha Sreenivas"],
  ["Shobha & Mahesh Associates", "Mr. Mahesh"],
  ["Finishing Lines Design Studio", "Ar. Mrs. Sucharita Hazra", "/clients/architects/finishing-lines.webp"],
  ["Radins Engineers", "Mr. Ranjith Shetty", "/clients/architects/radins-engineers.webp"],
];

/* What clients say (short extracts from their letters) */
export const TESTIMONIALS = [
  {
    quote: "They are quality conscious and they can complete the work within the stipulated period. We appreciate their team excellence, hard work and dedication.",
    by: "K. Vijaya Bhasakar Reddy, Chairman",
    org: "The Pyramid Spiritual Trust, Hyderabad",
  },
  {
    quote: "I appreciate the workmanship of BMSES Team, headed by Mr. Balamurugan M. N., for successful completion of the job within the timeline using the best quality materials.",
    by: "Brahmarshi Pitamaha Subhas Patriji, Founder",
    org: "Pyramid Spiritual Societies Movement",
  },
  {
    quote: "The successful completion of removing old damaged metal roofing sheet to new aluminium roofing sheet work of 50,000 sq ft. Their work seems to be very satisfactory.",
    by: "Ramana S, General Manager Engineering",
    org: "Geltec Private Limited",
  },
];

/* Projects page lists (company profile) */
export const PROJECTS_IN_HAND = [
  { title: "Pyramid Structure Building", place: "Vaniyambadi, Tamil Nadu" },
  { title: "Pyramid Structure Building", place: "Vikarabad, Telangana" },
];
export const HANDED_OVER = [
  { title: "The Pyramid Spiritual Trust", place: "Hyderabad" },
  { title: "Geltec Pvt Ltd", place: "Attibele, Bangalore" },
  { title: "Hoist Advertising and Branding LLP", place: "Bangalore" },
  { title: "The Pyramid Spiritual Centre", place: "Kolar, Karnataka" },
  { title: "Quantum Life Foundation", place: "Vikarabad, Telangana" },
  { title: "Swami Vivekananda Yoga Anusandhana Samsthana", place: "Jigani, Bangalore" },
  { title: "Shreans Daga Foundation, Pyramid Spiritual Trust", place: "Kanakpura, Karnataka" },
];
export const LOCATIONS = [
  { title: "Peenya, Jigani & Bommasandra", place: "Bangalore" },
  { title: "Sansu Automotives Pvt Ltd", place: "Narasapura, Kolar, Karnataka" },
  { title: "Vokkaligara Samudaya Bhavana, Kalyana Mantapa", place: "Sakleshpura, Karnataka" },
  { title: "West Coast Paper Mill", place: "Dandeli, Karnataka" },
  { title: "Shahi Exports Pvt Ltd", place: "Maddur & Shimoga, Karnataka" },
  { title: "Sri Chamundeshwari Sugars Ltd", place: "K M Doddi, Mandya, Karnataka" },
  { title: "Sandeep Lead Alloy India Pvt Ltd", place: "Malur, Karnataka" },
  { title: "TTK Prestige Ltd factory buildings", place: "Hosur, Coimbatore & Roorkee" },
  { title: "Coromandel Engineering Co., Silkroad Sugar P Ltd", place: "Kakinada, Andhra Pradesh" },
  { title: "The Pyramid Spiritual Trust", place: "Kadthal, Hyderabad, Telangana" },
  { title: "Quantum Life Foundation", place: "Vikarabad, Telangana" },
  { title: "Swami Vivekananda Yoga Anusandhana Samsthana", place: "Jigani, Bangalore" },
];

/* Company Profile page text (from the company profile document) */
export const PROFILE = {
  vision: "To be the world's most reliable and innovative manufacturer, service and solution provider in the Structural Fabrication and Roofing Sheet industry.",
  mission:
    "To supply high-quality steel products, providing related services and solutions to a worldwide client base while utilising innovative technologies within an environment of motivated employees, focused on continuous improvement, highest business standards, work ethics and corporate citizenship, leading to added value for our customers.",
  design:
    "Our design department can design any complex structure; our professionals specialise in structures built from TATA-make rectangular hollow sections. We maintain high quality standards and a total quality management system, and monitor every project at every stage to complete it on schedule.",
  welders: "All BMSES welders are well trained, tested and approved by a competent authority, and our team takes up any challenging job in mild-steel structural fabrication.",
  edge: "State-of-the-art infrastructure and the latest machines in Bangalore let us meet every client requirement within the stipulated time, without compromising on quality.",
  quality: "Roofing solutions are executed under the supervision of educated, industrially trained personnel to international quality standards, so every prefabricated steel structure is world-class.",
  offers: ["Pre-fabricated structures", "Roofing solutions", "Structure & roofing", "Polycarbonate domes", "Atriums", "Skylights", "Pyramids", "Warehouses", "Hangars", "Industrial sheds"],
};

/* Gallery page: every photo, with a category for the filter.
   TODO: add more photos (put them in /public/gallery/). */
export const GALLERY = [
  { cat: "Pyramids & Domes", title: "Pyramid structure interior", ...P("pyramid-interior") },
  { cat: "Pyramids & Domes", title: "Meditation pyramid", ...P("pyramid-statue") },
  { cat: "Pyramids & Domes", title: "White pyramid structure", ...P("pyramid-white") },
  { cat: "Pyramids & Domes", title: "Green pyramid centre", ...P("pyramid-green") },
  { cat: "Industrial Buildings", title: "Factory frames with EOT crane", ...P("factory-frames") },
  { cat: "Industrial Buildings", title: "Large warehouse interior", ...P("warehouse-interior") },
  { cat: "Roofing", title: "Metal roof with turbo ventilators", ...P("roof-ventilators") },
  { cat: "Steel Structures", title: "Curved roof shed", ...P("curved-roof-shed") },
  { cat: "Industrial Buildings", title: "Factory roof structure", ...P("factory-roof-interior") },
  { cat: "Steel Structures", title: "Industrial building cladding", ...P("cladding-building") },
  { cat: "Industrial Buildings", title: "Industrial shed with EOT crane", ...P("crane-plant") },
  { cat: "Industrial Buildings", title: "Warehouse frame erection", ...P("warehouse-frames") },
  { cat: "Steel Structures", title: "Arched truss hangar", ...P("arched-hangar") },
  { cat: "Steel Structures", title: "Long-span roof truss erection", ...P("truss-erection") },
  { cat: "Industrial Buildings", title: "Production hall with crane girder", ...P("production-hall") },
  { cat: "Industrial Buildings", title: "Warehouse ready for handover", ...P("warehouse-complete") },
  { cat: "Steel Structures", title: "Conveyor gallery", ...P("conveyor-gallery") },
  { cat: "Steel Structures", title: "Plant structure", ...P("plant-structure") },
  { cat: "Pyramids & Domes", title: "Pyramid roof structure", ...P("pyramid") },
  { cat: "Roofing", title: "Roof sheeting in progress", ...P("roof-sheeting") },
  { cat: "Solar", title: "Rooftop solar structure", ...P("rooftop-solar") },
  { cat: "Solar", title: "Ground-mount solar structure", ...P("ground-solar") },
];
