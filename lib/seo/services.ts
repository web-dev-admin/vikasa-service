export type ServiceGroup = 'interiors' | 'woodwork' | 'repairs' | 'finishing';

export interface ServiceOffering {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  name: string;
  shortName: string;
  group: ServiceGroup;
  groupLabel: string;
  bookingCat: string;
  serviceCategory: string;
  serviceType: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  h1: string;
  eyebrow: string;
  intro: string;
  overviewParagraphs: string[];
  offerings: ServiceOffering[];
  highlights: string[];
  process: ServiceProcessStep[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
  extendedCoverage: boolean;
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
  lastModified: string;
}

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: 'interior-design',
    name: 'Turnkey Interior Design in Erode',
    shortName: 'Interior Design',
    group: 'interiors',
    groupLabel: 'Interiors & Living Spaces',
    bookingCat: 'interior-design',
    serviceCategory: 'Interior Design',
    serviceType: 'Interior Design',
    seoTitle: 'Interior Designers in Erode',
    metaDescription:
      'Residential and commercial turnkey interior designers in Erode. 3D space planning, IS:710 BWP plywood woodwork, ceilings, lighting, and coordinated execution.',
    primaryKeyword: 'interior designers in Erode',
    secondaryKeywords: [
      'home interior designers Erode',
      'residential interior design Erode',
      'commercial interior design Erode',
      'turnkey interiors Erode',
      'interior design consultation Erode',
      'Interior Design',
      'Interior Design in Erode',
      'Interior Design Tamil Nadu',
    ],
    h1: 'Turnkey Interior Design Services in Erode',
    eyebrow: 'Residential & Commercial Interiors',
    intro:
      'Vikasa Services & Interiors plans, fabricates, and installs complete home and commercial interiors in Erode and across western Tamil Nadu. Every project brings 3D space planning, calibrated IS:710 marine plywood woodwork, electrical lighting, false ceiling, and painting under one coordinated supervisor.',
    overviewParagraphs: [
      'Whether you are moving into a new villa on Perundurai Road, renovating a 2BHK or 3BHK apartment in Thindal, or outfitting a showroom or office in Erode city, managing separate carpenters, electricians, and painters often causes delays and mismatched finishes. Our turnkey approach assigns one coordination desk from initial site measurement to final handover.',
      'All core cabinetry is specified with IS:710 boiling waterproof (BWP) marine-grade plywood, factory CNC edge-banding, and transparent itemized quotations so you know exactly which board grades, laminates, and hardware brands are being installed before fabrication begins.',
    ],
    offerings: [
      {
        title: 'Full Home Turnkey Interiors',
        description:
          'Coordinated design and execution across kitchens, bedrooms, living rooms, foyer partitions, and utility areas for independent houses and apartments.',
      },
      {
        title: 'Commercial & Office Interiors',
        description:
          'Functional reception desks, workstations, display shelving, storage cabinets, and lighting layouts tailored for retail shops and offices in Erode.',
      },
      {
        title: '3D Layout & Material Consultation',
        description:
          'Site measurements followed by practical 3D layout planning, laminate and veneer finish selection, and itemized cost breakdowns.',
      },
      {
        title: 'Renovation & Remodeling',
        description:
          'Upgrade outdated kitchens, wardrobes, lighting points, wall finishes, and ceilings with dust-minimized on-site installation.',
      },
    ],
    highlights: [
      '100% IS:710 certified BWP marine plywood for wet and load-bearing zones',
      'Itemized quotations with clearly stated board grades and hardware specs',
      'Single point of coordination across woodwork, electrical, plumbing, and painting',
      'Post-handover installation support and manufacturer-backed hardware warranties',
    ],
    process: [
      {
        title: 'On-Site Measurement',
        description: 'We visit your property in Erode to capture dimensions, wall alignment, plumbing lines, and electrical points.',
      },
      {
        title: '3D Design & Estimate',
        description: 'Review practical room layouts, finish samples, and an itemized quote with zero hidden contractor margins.',
      },
      {
        title: 'Factory Fabrication',
        description: 'Calibrated plywood cutting and multi-roller edge-banding minimize manual site cutting and keep finishes crisp.',
      },
      {
        title: 'Installation & Handover',
        description: 'Coordinated fitting by experienced carpenters with a 10-point alignment, hinge, and cleanup check.',
      },
    ],
    faqs: [
      {
        question: 'Do you handle both residential and commercial interior design in Erode?',
        answer:
          'Yes. We execute turnkey interiors for apartments, independent villas, offices, clinics, and retail spaces in Erode and nearby towns, with outstation turnkey projects supported across Coimbatore, Salem, Tiruppur, and Namakkal upon prior consultation.',
      },
      {
        question: 'What is included in a Vikasa interior design consultation?',
        answer:
          'Our initial consultation covers a site measurement visit in Erode, discussion of storage and lifestyle requirements, finish guidance (laminates, acrylic, veneers), and preparation of a transparent, itemized project estimate.',
      },
      {
        question: 'Which plywood and hardware brands do you work with?',
        answer:
          'For structural kitchen and wardrobe boxes, we specify IS:710 BWP marine plywood. Functional hardware such as soft-close hinges, tandem drawers, and lift-ups are sourced from established brands including Hafele, Hettich, and Ebco depending on project specification.',
      },
    ],
    relatedSlugs: ['modular-kitchen', 'custom-wardrobes', 'tv-unit-design', 'false-ceiling'],
    extendedCoverage: true,
    image: {
      src: '/showcase/living_room_erode.webp',
      alt: 'Turnkey residential living room interior design in Erode by Vikasa Services & Interiors',
      caption: 'Residential living space interior concept delivered with custom fluted paneling and lighting.',
    },
    lastModified: '2026-12-31',
  },
  {
    slug: 'modular-kitchen',
    name: 'Modular Kitchen Designers in Erode',
    shortName: 'Modular Kitchen',
    group: 'interiors',
    groupLabel: 'Interiors & Living Spaces',
    bookingCat: 'interior-design',
    serviceCategory: 'Interior Design',
    serviceType: 'Modular Kitchen Design & Installation',
    seoTitle: 'Modular Kitchen Designers in Erode',
    metaDescription:
      'Custom modular kitchen design and installation in Erode built with IS:710 BWP marine plywood, soft-close hardware, acrylic or laminate shutters, and smart storage.',
    primaryKeyword: 'modular kitchen Erode',
    secondaryKeywords: [
      'modular kitchen designers in Erode',
      'custom modular kitchen Erode',
      'modular kitchen installation Erode',
      'plywood modular kitchen Erode',
      'Interior Design',
      'Carpentry & Plywood Work',
    ],
    h1: 'Custom Modular Kitchen Design & Installation in Erode',
    eyebrow: 'BWP Marine Plywood Kitchens',
    intro:
      'Our modular kitchens are engineered for everyday South Indian cooking—steam, spices, heavy cookware, and frequent wet cleaning. Built exclusively with IS:710 boiling waterproof marine plywood and precision edge-banded shutters, they balance practical workflow with clean contemporary design.',
    overviewParagraphs: [
      'Kitchen cabinets in Erode homes face heat, humidity, and heavy daily loading. Particle board and low-grade MDF swell near sink and chimney zones within a few seasons. Vikasa builds base units, tall pantries, and sink cabinets on calibrated IS:710 BWP marine plywood frames designed for long-term durability.',
      'We configure L-shaped, U-shaped, parallel, and straight modular kitchens around your existing plumbing and chimney duct positions. Storage is planned using cutlery organisers, deep tandem boxes for pressure cookers and vessels, bottle pull-outs, corner accessories, and overhead lofts.',
    ],
    offerings: [
      {
        title: 'L-Shaped, U-Shaped & Parallel Layouts',
        description:
          'Space-efficient kitchen triangles tailored to compact apartments and spacious independent homes across Erode.',
      },
      {
        title: 'Waterproof Sink & Under-Counter Carcasses',
        description:
          'IS:710 boiling waterproof marine plywood base cabinets sealed against moisture around sinks and water purifiers.',
      },
      {
        title: 'Acrylic & High-Pressure Laminate Shutters',
        description:
          'Scratch-resistant matte, gloss, and wood-grain shutter finishes with factory edge-banding for easy oil wipe-down.',
      },
      {
        title: 'Soft-Close Tandem Drawers & Tall Units',
        description:
          'Ergonomic pull-out baskets, masala racks, magic corners, and built-in appliance housings using Hafele, Hettich, or Ebco hardware.',
      },
    ],
    highlights: [
      '100% IS:710 BWP marine plywood carrying up to a 10-year manufacturer warranty against borer & delamination under residential use',
      'Factory CNC edge-banding to prevent moisture seepage into shutter edges',
      'Coordinated chimney, sink, electrical socket, and granite/quartz countertop readiness',
      'Designed specifically for heavy Indian utensils and oil-intensive cooking',
    ],
    process: [
      {
        title: 'Kitchen Audit & Triangulation',
        description: 'We map sink, hob, fridge, RO, and electrical points to reduce walking effort while cooking.',
      },
      {
        title: '3D Elevation & Shutter Selection',
        description: 'Approve internal drawer divisions, loft coverage, and laminate or acrylic colour combinations.',
      },
      {
        title: 'Modular Box Fabrication',
        description: 'Precision cutting, hardware grooving, and edge-banding executed cleanly in factory conditions.',
      },
      {
        title: 'Levelled Installation',
        description: 'On-site mounting, soft-close hinge tuning, silicone edge sealing, and handover inspection.',
      },
    ],
    faqs: [
      {
        question: 'Why do you recommend IS:710 marine plywood for modular kitchens in Erode?',
        answer:
          'Kitchens are exposed to water splashes, steam, and humidity. IS:710 certified Boiling Waterproof (BWP) plywood resists delamination and swelling far better than particle board or standard commercial ply, making it the dependable structural core for Indian kitchens.',
      },
      {
        question: 'Can you renovate an existing kitchen without breaking the granite countertop?',
        answer:
          'Yes. If your existing stone slab and wall plumbing are structurally sound, we can custom-fit new modular carcasses, shutters, and tandem drawers beneath the current slab.',
      },
      {
        question: 'How do I get a modular kitchen cost estimate in Erode?',
        answer:
          'Book a site measurement via our online form or call +91 98656 52420. Pricing depends on kitchen dimensions, finish choice (laminate vs acrylic), and hardware brand selection, and we share an itemized quote before work starts.',
      },
    ],
    relatedSlugs: ['custom-wardrobes', 'plywood-work', 'interior-design', 'plumbing'],
    extendedCoverage: true,
    image: {
      src: '/showcase/modular_kitchen_erode.webp',
      alt: 'Custom modular kitchen in Erode with IS:710 marine plywood cabinets and quartz countertop',
      caption: 'Modular kitchen setup on Perundurai Road, Erode featuring soft-close storage and quartz worktop.',
    },
    lastModified: '2026-12-31',
  },
  {
    slug: 'custom-wardrobes',
    name: 'Custom Plywood Wardrobes in Erode',
    shortName: 'Custom Wardrobes',
    group: 'interiors',
    groupLabel: 'Interiors & Living Spaces',
    bookingCat: 'interior-design',
    serviceCategory: 'Interior Design',
    serviceType: 'Custom Wardrobe Design & Installation',
    seoTitle: 'Custom Wardrobes in Erode',
    metaDescription:
      'Floor-to-ceiling sliding, hinged, and walk-in plywood wardrobes in Erode with anti-warp frames, lofts, soft-close channels, and concealed lighting.',
    primaryKeyword: 'custom wardrobes Erode',
    secondaryKeywords: [
      'bedroom wardrobe design Erode',
      'sliding wardrobe Erode',
      'plywood wardrobe makers Erode',
      'custom storage solutions Erode',
      'Interior Design',
      'Carpentry & Plywood Work',
    ],
    h1: 'Custom Plywood Wardrobes & Bedroom Storage in Erode',
    eyebrow: 'Sliding, Hinged & Loft Storage',
    intro:
      'Maximize every inch of bedroom wall height with custom floor-to-ceiling wardrobes built from calibrated plywood. We design practical internal compartments—hanging zones, saree drawers, lockable safes, dresser niches, and overhead lofts—fitted precisely to your room dimensions.',
    overviewParagraphs: [
      'Ready-made cupboards leave awkward dust traps along the ceiling and rarely match actual family storage habits. Custom wardrobes fabricated on site and in our factory workflow fit flush against walls and beams, turning unused vertical space into structured storage.',
      'Choose smooth sliding doors for tighter walkways next to the bed, classic openable hinged shutters for full interior visibility, or tinted glass shutters with warm internal lighting for master bedrooms in Erode.',
    ],
    offerings: [
      {
        title: 'Sliding Door Wardrobes',
        description:
          'Space-saving top-hung or floor-track sliding shutters fitted with aluminium edge profiles and anti-warp straighteners.',
      },
      {
        title: 'Openable Hinged Wardrobes',
        description:
          'Durable full-access shutters using concealed soft-close hydraulic hinges in matte, gloss, or fluted wood-grain finishes.',
      },
      {
        title: 'Overhead Lofts & Storage Bridging',
        description:
          'Seamless ceiling-height lofts for seasonal luggage and bedding, color-matched to main wardrobe shutters.',
      },
      {
        title: 'Integrated Dressing & Study Units',
        description:
          'Combined mirror vanity niches, concealed cosmetic drawers, bedside tables, and compact study desks.',
      },
    ],
    highlights: [
      'Calibrated plywood frames with anti-warp hardware on tall shutters',
      'Custom internal partitions tailored for sarees, shirts, jewellery, and luggage',
      'Optional concealed LED strip integration wired neatly inside cabinets',
      'Clean matte, wood-grain laminate, fluted panel, or smoked-glass front options',
    ],
    process: [
      {
        title: 'Room & Beam Measurement',
        description: 'Accurate measuring around beams, switchboards, AC lines, and bed clearance zones.',
      },
      {
        title: 'Internal Partition Planning',
        description: 'Finalize drawer counts, hanging rod heights, mirror placement, and loft depth.',
      },
      {
        title: 'Precision Woodwork & Laminating',
        description: 'Panels pressed, edge-banded, and pre-fitted with matching profile handles.',
      },
      {
        title: 'On-Site Assembly & Leveling',
        description: 'Clean installation with aligned shutter gaps, smooth runner testing, and lock checks.',
      },
    ],
    faqs: [
      {
        question: 'Which is better for a compact bedroom: sliding or hinged wardrobe?',
        answer:
          'Sliding wardrobes are ideal when the distance between the bed and the wardrobe wall is tight because doors do not swing outward. Hinged wardrobes work well when you have ample walkway space and prefer full simultaneous access to all shelves.',
      },
      {
        question: 'Can you add a loft above an existing bedroom cupboard?',
        answer:
          'Yes. Our carpentry and interior team can fabricate matching overhead lofts and shutter facades to maximize vertical storage in existing Erode homes.',
      },
      {
        question: 'Are your custom wardrobes resistant to warping in tall shutters?',
        answer:
          'We use calibrated plywood cores and appropriate anti-warp channels or stiffeners on tall sliding shutters, keeping doors aligned over long-term daily use.',
      },
    ],
    relatedSlugs: ['interior-design', 'plywood-work', 'carpentry', 'tv-unit-design'],
    extendedCoverage: true,
    image: {
      src: '/showcase/custom_wardrobe_erode.webp',
      alt: 'Custom floor-to-ceiling plywood wardrobe with fluted oak finish in Thindal, Erode',
      caption: 'Floor-to-ceiling bedroom wardrobe designed for a residence in Thindal, Erode.',
    },
    lastModified: '2026-12-31',
  },
  {
    slug: 'tv-unit-design',
    name: 'TV Unit Design & Living Room Interiors in Erode',
    shortName: 'TV Unit Design',
    group: 'interiors',
    groupLabel: 'Interiors & Living Spaces',
    bookingCat: 'interior-design',
    serviceCategory: 'Interior Design',
    serviceType: 'TV Unit Design & Living Room Paneling',
    seoTitle: 'TV Unit & Living Room Design in Erode',
    metaDescription:
      'Custom wooden TV cabinets, fluted wall paneling, floating entertainment consoles, and concealed wire management for living rooms in Erode.',
    primaryKeyword: 'TV unit design Erode',
    secondaryKeywords: [
      'living room interiors Erode',
      'custom TV cabinet Erode',
      'wooden TV unit Erode',
      'living room wall paneling Erode',
      'Interior Design',
      'Carpentry & Plywood Work',
    ],
    h1: 'TV Unit Design & Living Room Paneling in Erode',
    eyebrow: 'Media Walls & Floating Consoles',
    intro:
      'Turn your living room into an inviting, clutter-free focal point with custom TV entertainment units built around your screen size, set-top boxes, soundbar, and room lighting. We combine plywood consoles, fluted wall panels, marble-finish laminates, and concealed cable channels.',
    overviewParagraphs: [
      'Exposed TV wires, tangled routers, and undersized shelves distract from an otherwise well-kept living room. Our custom media units route every power cord, HDMI cable, and broadband line neatly behind the back panel while leaving accessible storage drawers for remotes, controllers, and everyday items.',
      'Whether you prefer a minimal floating console on a textured wall or a full-width feature wall with vertical wooden louvers, display ledges, and warm cove lighting, we build to fit your exact wall dimensions in Erode.',
    ],
    offerings: [
      {
        title: 'Floating Wooden TV Consoles',
        description:
          'Wall-mounted low-profile drawers keeping floor space open for easy mopping and a clean modern look.',
      },
      {
        title: 'Fluted & Louvered Wall Paneling',
        description:
          'Acoustic and decorative vertical slat paneling paired with laminate, veneer, or stone-texture backboards.',
      },
      {
        title: 'Concealed Cable & Router Management',
        description:
          'Hidden conduit routing for TV power, soundbars, Wi-Fi routers, and set-top boxes with ventilation gaps.',
      },
      {
        title: 'Display Shelves & Crockery Integration',
        description:
          'Balanced open niches, closed lower cabinets, and glass-front display columns with warm accent LEDs.',
      },
    ],
    highlights: [
      'Exact wall-width fitting with zero awkward gaps beside pillars or doors',
      'Integrated electrical routing coordinated with our in-house electricians',
      'Moisture- and scratch-resistant laminates suited for easy dusting',
      'Pairs smoothly with gypsum false ceilings and ambient cove lighting',
    ],
    process: [
      {
        title: 'Wall & Socket Assessment',
        description: 'Review TV mounting height, viewing distance, existing sockets, and wall dampness.',
      },
      {
        title: 'Elevation & Texture Pairing',
        description: 'Match wood tones, fluted slats, and marble-texture panels to your sofa and flooring.',
      },
      {
        title: 'Panel & Console Fabrication',
        description: 'Clean edge-banding, louver spacing, and drawer runner installation prior to mounting.',
      },
      {
        title: 'Mounting & Lighting Setup',
        description: 'Secure wall anchoring, cable hiding, and warm profile lighting connection.',
      },
    ],
    faqs: [
      {
        question: 'Can you hide all TV, soundbar, and Wi-Fi wires without breaking the wall?',
        answer:
          'Yes. Using a back-panel plywood frame mounted slightly off the wall, we route cables neatly behind the panel with discreet access flaps so you avoid heavy wall chiseling.',
      },
      {
        question: 'What plywood thickness is used for a wall-mounted TV unit?',
        answer:
          'Structural back frames and console boxes are built with calibrated plywood thickness suited to the wall anchor load and TV bracket weight, ensuring safe, level mounting.',
      },
      {
        question: 'Do you also install matching pooja units and foyer partitions?',
        answer:
          'Yes. As part of living room interiors in Erode, we design coordinated foyer partitions, shoe racks, and custom wooden pooja mandirs in matching finishes.',
      },
    ],
    relatedSlugs: ['interior-design', 'false-ceiling', 'plywood-work', 'electrical'],
    extendedCoverage: true,
    image: {
      src: '/showcase/living_room_erode.webp',
      alt: 'Wooden TV entertainment unit with fluted wall paneling in Bhavani Road, Erode',
      caption: 'Custom living room TV console and feature wall paneling for a home on Bhavani Road, Erode.',
    },
    lastModified: '2026-12-31',
  },
  {
    slug: 'false-ceiling',
    name: 'False Ceiling Design & Installation in Erode',
    shortName: 'False Ceiling',
    group: 'interiors',
    groupLabel: 'Interiors & Living Spaces',
    bookingCat: 'interior-design',
    serviceCategory: 'Interior Design',
    serviceType: 'False Ceiling Installation',
    seoTitle: 'False Ceiling Designers in Erode',
    metaDescription:
      'Gypsum and POP false ceiling design and installation in Erode with recessed lighting, cove profiles, clean framing, and coordinated electrical wiring.',
    primaryKeyword: 'false ceiling design Erode',
    secondaryKeywords: [
      'gypsum false ceiling Erode',
      'POP ceiling design Erode',
      'home ceiling installation Erode',
      'Interior Design',
      'Electrical & Lighting',
    ],
    h1: 'Gypsum & POP False Ceiling Installation in Erode',
    eyebrow: 'Architectural Ceilings & Lighting',
    intro:
      'Upgrade your living room, bedrooms, and commercial spaces with crisp gypsum and POP false ceilings designed for balanced lighting, concealed wiring, and thermal comfort. Our coordinated crew handles framing, board jointing, putty finishing, and recessed light cutouts together.',
    overviewParagraphs: [
      'Well-planned ceiling lighting transforms the mood of a room far more effectively than bright overhead tube lights alone. A false ceiling conceals fan rods, AC copper piping, and electrical conduits while housing warm cove strips and focused spotlights exactly where you need them.',
      'We avoid cluttered multi-tier dust traps, focusing instead on durable, cleanly levelled gypsum board and POP detailing that stays crack-free and complements modern Erode homes and showrooms.',
    ],
    offerings: [
      {
        title: 'Gypsum Board False Ceilings',
        description:
          'Fast, lightweight, and precision-levelled ceilings with crisp perimeter coves for living rooms and bedrooms.',
      },
      {
        title: 'POP Ceiling Detailing',
        description:
          'Custom curved profiles, recessed drop panels, and decorative cornices tailored for traditional or contemporary spaces.',
      },
      {
        title: 'Cove, Spot & Profile Lighting Layout',
        description:
          'Pre-planned electrical conduits and clean cutouts for LED downlights, strip coves, and ceiling fans.',
      },
      {
        title: 'Commercial & Office Ceilings',
        description:
          'Practical ceiling layouts accommodating AC cassettes, track lighting, and neat service access.',
      },
    ],
    highlights: [
      'Laser-levelled metal framing for crisp, even edges across large rooms',
      'Dedicated electrical coordination so light points and fan boxes align properly',
      'Joint taping and smooth putty preparation ready for interior emulsion painting',
      'Clean consideration of ceiling fan height and AC indoor unit clearances',
    ],
    process: [
      {
        title: 'Height & Clearance Check',
        description: 'Verify slab height, beam drops, curtain pelmets, AC mounting, and fan rod clearance.',
      },
      {
        title: 'Ceiling & Lighting Layout',
        description: 'Align cove recesses, spotlight spacing, and two-way switch lines before framing begins.',
      },
      {
        title: 'Framing & Board Fixing',
        description: 'Install metal channels, run electrical conduits, fix gypsum or POP boards, and finish joints.',
      },
      {
        title: 'Painting & Fixture Handover',
        description: 'Sand smooth, apply primer and paint, and verify lights and fans work cleanly.',
      },
    ],
    faqs: [
      {
        question: 'Which is better for home interiors: gypsum or POP false ceiling?',
        answer:
          'Gypsum boards are factory-made, quicker to install, and create less site mess, making them well suited for straight modern designs and cove lighting. POP is preferred when you need custom curved mouldings or intricate decorative edges.',
      },
      {
        question: 'Does a false ceiling make a room feel too low?',
        answer:
          'A minimal perimeter drop keeps the central slab height generous while hiding wiring and providing indirect cove light. We check your exact slab height during the site visit before suggesting drop depth.',
      },
      {
        question: 'Can you coordinate the electrical lighting and painting along with the ceiling?',
        answer:
          'Yes. Because Vikasa also manages verified electricians and painters in Erode, wiring, ceiling finishing, painting, and light fixture mounting can be scheduled in sequence without gaps.',
      },
    ],
    relatedSlugs: ['interior-design', 'tv-unit-design', 'electrical', 'painting'],
    extendedCoverage: true,
    lastModified: '2026-12-31',
  },
  {
    slug: 'carpentry',
    name: 'Carpentry Services in Erode',
    shortName: 'Carpentry',
    group: 'woodwork',
    groupLabel: 'Carpentry & Plywood',
    bookingCat: 'carpentry',
    serviceCategory: 'Carpentry & Plywood Work',
    serviceType: 'Carpentry & Furniture Repair',
    seoTitle: 'Carpenter in Erode | Wood & Lock Repair',
    metaDescription:
      'Hire verified carpenters in Erode for door and window repair, lock installation, hinge fixes, furniture assembly, and custom woodwork via Vikasa Services.',
    primaryKeyword: 'carpenter in Erode',
    secondaryKeywords: [
      'carpentry services Erode',
      'furniture repair Erode',
      'door repair Erode',
      'window repair Erode',
      'lock installation Erode',
      'custom woodwork Erode',
      'Carpentry & Plywood Work',
      'Carpentry & Plywood Work in Erode',
    ],
    h1: 'Verified Carpentry & Furniture Repair Services in Erode',
    eyebrow: 'On-Demand Skilled Carpenters',
    intro:
      'From sticking main doors and broken cupboard locks to loose bed frames and modular cabinet repairs, our coordinator dispatches experienced carpenters across Erode for reliable, neatly finished repair and installation work.',
    overviewParagraphs: [
      'Finding a dependable carpenter for smaller repair jobs often means endless follow-up calls or inconsistent workmanship. With Vikasa Services, our operations coordinator confirms your exact requirement over the phone and assigns a background-verified carpenter from our Erode network.',
      'We handle routine household fixes—door alignment, mesh door repair, handle and cylinder locks, drawer channels, dining chair joints, and furniture assembly—alongside custom shelving and small woodwork upgrades.',
    ],
    offerings: [
      {
        title: 'Door & Window Repair',
        description:
          'Sticking or rubbing wooden doors, hinge replacement, frame alignment, stoppers, latches, and mosquito mesh door fixes.',
      },
      {
        title: 'Lock Repair & Installation',
        description:
          'Main door handle locks, mortise locks, night latches, cupboard cam locks, and cylinder replacements.',
      },
      {
        title: 'Furniture Assembly & Repair',
        description:
          'Cot and bed frame tightening, loose dining chair joints, drawer slider replacement, and flat-pack furniture assembly.',
      },
      {
        title: 'Small Custom Woodwork & Fittings',
        description:
          'Curtain rod brackets, wall shelves, mirror frames, cabinet hinge upgrades, and laminate patch repairs.',
      },
    ],
    highlights: [
      'Human-coordinated dispatch—your phone number is never broadcast to random vendors',
      'Experienced carpenters equipped for both hardwood and plywood fittings',
      'Clear requirement check before site visit to reduce unnecessary repeat trips',
      'Available across Erode city, Perundurai, Thindal, Bhavani, Chithode, and nearby towns',
    ],
    process: [
      {
        title: 'Submit Booking Request',
        description: 'Choose Carpentry on our booking page or call/WhatsApp +91 98656 52420 with a brief note.',
      },
      {
        title: 'Coordinator Confirmation',
        description: 'We confirm the exact repair task, door or hardware type, and convenient visit window.',
      },
      {
        title: 'Verified Carpenter Visit',
        description: 'An assigned local carpenter completes fitting, alignment, or repair neatly on site.',
      },
      {
        title: 'Work Check & Closure',
        description: 'Confirm smooth lock/hinge operation and clean finish before job completion.',
      },
    ],
    faqs: [
      {
        question: 'Can I book a carpenter in Erode for a single door lock or hinge repair?',
        answer:
          'Yes. Our on-demand carpentry service covers small single-item repairs such as lock replacements, sticking doors, drawer channels, and cupboard hinges as well as multi-room woodwork.',
      },
      {
        question: 'Do you repair modular kitchen cabinet hinges and drawer runners?',
        answer:
          'Yes. Our carpenters repair and replace soft-close concealed hinges, telescopic channels, lift-up stays, and loose shutter screws on modular kitchens and wardrobes.',
      },
      {
        question: 'Should I buy replacement locks or hinges beforehand?',
        answer:
          'If you already have preferred hardware, our carpenter can install it directly. Otherwise, discuss the lock or hinge size with our coordinator during confirmation so the right fit is arranged.',
      },
    ],
    relatedSlugs: ['plywood-work', 'custom-wardrobes', 'modular-kitchen', 'interior-design'],
    extendedCoverage: false,
    lastModified: '2026-12-31',
  },
  {
    slug: 'plywood-work',
    name: 'Custom Plywood Work in Erode',
    shortName: 'Plywood Work',
    group: 'woodwork',
    groupLabel: 'Carpentry & Plywood',
    bookingCat: 'carpentry',
    serviceCategory: 'Carpentry & Plywood Work',
    serviceType: 'Custom Plywood Fabrication',
    seoTitle: 'Custom Plywood Work in Erode',
    metaDescription:
      'Precision plywood work in Erode for custom shelves, loft shutters, partitions, pooja units, study tables, and cabinetry using calibrated IS:710 marine plywood.',
    primaryKeyword: 'plywood work Erode',
    secondaryKeywords: [
      'custom woodwork Erode',
      'plywood wardrobe makers Erode',
      'carpentry services Erode',
      'modular kitchen Erode',
      'Carpentry & Plywood Work',
      'Carpentry & Plywood Work Tamil Nadu',
    ],
    h1: 'Custom Plywood Work & Fabrication in Erode',
    eyebrow: 'Calibrated BWP & Commercial Plywood',
    intro:
      'When off-the-shelf furniture does not fit your room or last against humidity, custom plywood fabrication delivers exact sizing and dependable strength. Vikasa builds utility shelves, pooja units, loft coverings, study tables, office counters, and storage cabinets across Erode.',
    overviewParagraphs: [
      'The longevity of any wooden fixture depends on using the right plywood grade for the environment: IS:710 boiling waterproof (BWP) marine plywood for kitchens, sink cabinets, and damp walls, and calibrated structural plywood for dry bedroom and living room storage.',
      'We focus on clean cutting, proper edge sealing, sturdy screw holding, and smooth laminate or veneer finishing so everyday fixtures open smoothly and stand up to years of family or commercial use.',
    ],
    offerings: [
      {
        title: 'Loft Frames & Shutters',
        description:
          'Custom-fitted plywood loft coverings across bedrooms and kitchens with neat edge-banded shutters.',
      },
      {
        title: 'Pooja Units & Foyer Partitions',
        description:
          'Dedicated wooden pooja mandirs, decorative jali screens, shoe racks, and entrance partitions.',
      },
      {
        title: 'Study Tables & Home Office Desks',
        description:
          'Wall-fitted desks with overhead bookshelves, cable grommets, and lockable drawer pedestals.',
      },
      {
        title: 'Utility, Crockery & Shop Counters',
        description:
          'Heavy-duty storage cabinets, billing counters, display racks, and wash-area utility cupboards.',
      },
    ],
    highlights: [
      'Honest board-grade specification matching wet vs dry room exposure',
      'Precision edge-banding to seal exposed plywood edges from moisture and peeling',
      'Custom dimensions built around pillars, beams, and uneven walls',
      'Seamless laminate, acrylic, or wood-grain finish matching existing interiors',
    ],
    process: [
      {
        title: 'Requirement & Wall Check',
        description: 'We assess exact dimensions, wall load-bearing capability, and moisture conditions.',
      },
      {
        title: 'Material & Finish Selection',
        description: 'Select plywood grade, laminate colour, edge band, and functional hardware transparently.',
      },
      {
        title: 'Accurate Fabrication',
        description: 'Clean cutting, pressing, and edge finishing for crisp joints and smooth shutter gaps.',
      },
      {
        title: 'Fitting & Cleanup',
        description: 'Sturdy anchoring, alignment tuning, and dust-minimized handover.',
      },
    ],
    faqs: [
      {
        question: 'When should I choose BWP marine plywood over commercial plywood?',
        answer:
          'Always use IS:710 BWP marine plywood anywhere water, steam, or wall dampness is possible—such as modular kitchens, sink cabinets, utility areas, and exterior-facing walls. Standard calibrated plywood is suited for dry interior zones.',
      },
      {
        question: 'Can you match laminates to my existing bedroom or hall woodwork?',
        answer:
          'In most cases we can source closely matched solid, matte, or wood-grain laminate sheets so new loft shutters, study tables, or side cabinets blend naturally with existing furniture.',
      },
      {
        question: 'Do you take up standalone plywood items like a single pooja unit or study desk?',
        answer:
          'Yes. You can book standalone custom plywood projects in Erode as well as full turnkey home packages.',
      },
    ],
    relatedSlugs: ['carpentry', 'modular-kitchen', 'custom-wardrobes', 'tv-unit-design'],
    extendedCoverage: true,
    lastModified: '2026-12-31',
  },
  {
    slug: 'electrical',
    name: 'Electrical Services in Erode',
    shortName: 'Electrical Services',
    group: 'repairs',
    groupLabel: 'Home Repairs & Appliances',
    bookingCat: 'electrical',
    serviceCategory: 'Electrical & Lighting',
    serviceType: 'Electrical Repair & Installation',
    seoTitle: 'Electrician in Erode | Repairs & Fans',
    metaDescription:
      'Verified electricians in Erode for switchboard repair, ceiling fan installation, short circuit troubleshooting, MCB fixes, lighting points, and home maintenance.',
    primaryKeyword: 'electrician in Erode',
    secondaryKeywords: [
      'electrical services Erode',
      'electrical wiring repair Erode',
      'switchboard repair Erode',
      'ceiling fan installation Erode',
      'home electrical maintenance Erode',
      'Electrical & Lighting',
      'Electrical & Lighting in Erode',
      'Electrical & Lighting Tamil Nadu',
    ],
    h1: 'Verified Electrician & Electrical Services in Erode',
    eyebrow: 'Safe Home Electrical Repairs',
    intro:
      'Electrical faults require calm diagnosis and proper safety checks—not shortcuts. Book a verified electrician in Erode through Vikasa Services for switchboard repairs, tripping MCB troubleshooting, ceiling fan mounting, light fixtures, and general home electrical maintenance.',
    overviewParagraphs: [
      'From a sparking plug socket or burning switch smell to repeated MCB tripping or new LED light installations during room renovations, our coordination desk dispatches experienced electricians familiar with residential wiring layouts across Erode.',
      'Your contact details stay confidential with our operations team, and every dispatch is confirmed over the phone so the electrician understands your exact electrical issue and required fittings before arriving.',
    ],
    offerings: [
      {
        title: 'Switchboard Repair & Socket Replacement',
        description:
          'Replacing burnt switches, loose or sparking sockets, modular boxes, USB power points, and heavy-load AC/geyser switches.',
      },
      {
        title: 'Ceiling Fan Installation & Repair',
        description:
          'New fan mounting, wobbling correction, capacitor replacement, regulator fixes, and exhaust fan installations.',
      },
      {
        title: 'Short Circuit & Wiring Troubleshooting',
        description:
          'Diagnosing tripping MCBs/RCCBs, concealed wire faults, phase imbalance, and voltage fluctuation issues.',
      },
      {
        title: 'Lighting & Home Maintenance',
        description:
          'LED panel lights, tube lights, profile/cove lighting setup, outdoor gate lights, doorbell, and inverter socket connections.',
      },
    ],
    highlights: [
      'Coordinator-verified electrician dispatch with zero random third-party cold calls',
      'Structured fault diagnosis for tripping breakers and overheating sockets',
      'Seamless coordination with false ceiling and TV unit interior installations',
      'Serving homes, apartments, offices, and shops across Erode and nearby towns',
    ],
    process: [
      {
        title: 'Log Your Electrical Issue',
        description: 'Submit the online booking form or call +91 98656 52420 describing the fault or fixture count.',
      },
      {
        title: 'Phone Verification',
        description: 'Our coordinator checks urgency (such as partial power loss or sparking) and confirms timing.',
      },
      {
        title: 'On-Site Diagnosis & Repair',
        description: 'The assigned electrician inspects the circuit, fixes the fault, or mounts new fittings safely.',
      },
      {
        title: 'Load & Safety Check',
        description: 'Test switches, earthing/breaker behavior, and fixture stability before sign-off.',
      },
    ],
    faqs: [
      {
        question: 'My MCB keeps tripping frequently. Can an electrician diagnose the cause?',
        answer:
          'Yes. Frequent MCB tripping usually indicates an overload, faulty appliance, moisture entry, or damaged wiring insulation. Our electrician isolates circuits systematically to locate the root cause.',
      },
      {
        question: 'Do you handle ceiling fan and LED light installation for new flats in Erode?',
        answer:
          'Yes. We install ceiling fans, wall fans, exhaust fans, LED downlights, tube lights, chandeliers, and decorative cove lighting for newly constructed or renovated homes.',
      },
      {
        question: 'Is my phone number shared with multiple electricians when I book?',
        answer:
          'No. Vikasa uses a central operator-managed dispatch model. Only the coordinator-assigned electrician handles your confirmed visit.',
      },
    ],
    relatedSlugs: ['false-ceiling', 'ac-service', 'plumbing', 'interior-design'],
    extendedCoverage: false,
    lastModified: '2026-12-31',
  },
  {
    slug: 'plumbing',
    name: 'Plumbing Services in Erode',
    shortName: 'Plumbing Services',
    group: 'repairs',
    groupLabel: 'Home Repairs & Appliances',
    bookingCat: 'plumbing',
    serviceCategory: 'Plumbing',
    serviceType: 'Plumbing & Pipe Repair',
    seoTitle: 'Plumber in Erode | Leak & Tap Repair',
    metaDescription:
      'Verified plumbers in Erode for tap replacement, concealed pipe leakage, drainage blockages, toilet flush repair, and overhead water tank plumbing.',
    primaryKeyword: 'plumber in Erode',
    secondaryKeywords: [
      'plumbing services Erode',
      'tap repair Erode',
      'water leakage repair Erode',
      'drainage repair Erode',
      'water tank plumbing Erode',
      'toilet repair Erode',
      'Plumbing',
      'Plumbing in Erode',
      'Plumbing Tamil Nadu',
    ],
    h1: 'Verified Plumber & Plumbing Repair Services in Erode',
    eyebrow: 'Leak Detection, Fittings & Tank Plumbing',
    intro:
      'Leaking taps, blocked bathroom drains, dripping flush tanks, and concealed pipe seepage quickly waste water and damage walls. Book a verified plumber in Erode through Vikasa Services for prompt, tidy, coordinator-managed plumbing repairs and fittings.',
    overviewParagraphs: [
      'Whether you need an urgent mixer tap replacement, diagnosis of dampness spreading from a concealed bathroom pipe, or overhead tank float-valve and booster-pump piping, our Erode plumbing network covers day-to-day repairs and renovation plumbing work.',
      'During modular kitchen installations or bathroom upgrades, our plumbers also coordinate neatly with carpenters and tilers so sink traps, RO lines, and dishwasher/washing-machine inlet points are aligned cleanly before cabinets are sealed.',
    ],
    offerings: [
      {
        title: 'Tap Repair & Replacement',
        description:
          'Dripping pillar cocks, sink mixers, shower diverters, angle valves, health faucets, and flexible hose replacements.',
      },
      {
        title: 'Water Leakage & Drainage Repair',
        description:
          'Concealed pipe leak tracing, PVC/CPVC joint sealing, clogged bathroom/kitchen sink drains, and floor trap clearing.',
      },
      {
        title: 'Toilet & Flush Tank Repair',
        description:
          'Concealed and exposed flush valve repairs, ballcock replacements, commode re-fixing, seat covers, and jet spray fittings.',
      },
      {
        title: 'Water Tank & Motor Plumbing',
        description:
          'Overhead tank inlet/outlet piping, float valve fixes, overflow corrections, and booster/motor line connections.',
      },
    ],
    highlights: [
      'Experienced plumbers covering CPVC, UPVC, PVC, and GI residential piping',
      'Practical leak tracing to stop dampness before wall painting or woodwork',
      'Central human coordination with zero unwanted calls from random contractors',
      'Covers Erode city, Perundurai, Thindal, Bhavani, Chithode, Modakkurichi & surrounding areas',
    ],
    process: [
      {
        title: 'Describe the Plumbing Issue',
        description: 'Book online under Plumbing or call +91 98656 52420 with a quick description of the leak or fitting.',
      },
      {
        title: 'Slot & Spare Confirmation',
        description: 'Our coordinator confirms the visit slot and whether standard valves/fittings are already on hand.',
      },
      {
        title: 'Repair & Pressure Testing',
        description: 'The assigned plumber fixes the joint, valve, blockage, or fixture and checks flow and leaks.',
      },
      {
        title: 'Final Inspection',
        description: 'Verify dry joints, clean drainage, and steady tank operation before completing the job.',
      },
    ],
    faqs: [
      {
        question: 'Can you fix leaking bathroom taps and concealed flush tanks in Erode?',
        answer:
          'Yes. Our plumbers repair and replace standard bib taps, basin mixers, shower cartridges, jet sprays, and internal flush mechanisms for both exposed and concealed cisterns.',
      },
      {
        question: 'Do you handle kitchen sink plumbing during modular kitchen setup?',
        answer:
          'Yes. We align sink drain traps, hot/cold mixer points, RO water lines, and outlet connections so everything fits cleanly inside BWP marine plywood sink cabinets.',
      },
      {
        question: 'Can you clear blocked sink and bathroom floor drains?',
        answer:
          'Yes. We diagnose and clear grease, hair, and debris blockages in kitchen sinks, washbasins, and bathroom floor traps.',
      },
    ],
    relatedSlugs: ['cleaning', 'modular-kitchen', 'washing-machine-repair', 'painting'],
    extendedCoverage: false,
    lastModified: '2026-12-31',
  },
  {
    slug: 'painting',
    name: 'House Painting Services in Erode',
    shortName: 'Painting',
    group: 'finishing',
    groupLabel: 'Painting & Cleaning',
    bookingCat: 'painting',
    serviceCategory: 'Painting & Wall Finish',
    serviceType: 'House Painting & Wall Finishing',
    seoTitle: 'House Painters in Erode',
    metaDescription:
      'Professional house painters and painting contractors in Erode for interior walls, exterior painting, putty filling, crack repair, and wall finishing.',
    primaryKeyword: 'house painters in Erode',
    secondaryKeywords: [
      'painting contractors Erode',
      'interior painting Erode',
      'exterior wall painting Erode',
      'wall finishing services Erode',
      'Painting & Wall Finish',
      'Painting & Wall Finish in Erode',
      'Painting & Wall Finish Tamil Nadu',
    ],
    h1: 'Interior & Exterior House Painting Services in Erode',
    eyebrow: 'Surface Prep & Clean Wall Finishes',
    intro:
      'Long-lasting paint depends on proper surface preparation—scraping loose flakes, filling hairline cracks, levelling wall putty, applying primer, and laying down even coats. Vikasa coordinates skilled house painters in Erode for full-home repaints, interior touch-ups, and exterior protection.',
    overviewParagraphs: [
      'Peeling paint and damp patches in Erode homes are often caused by skipping primer, painting over unresolved seepage, or rushing coat drying times. Before quoting or painting, our team checks wall moisture, crack patterns, and ceiling surfaces so you get an honest prep-to-finish plan.',
      'We protect flooring, switches, wardrobes, and newly installed modular woodwork before work begins, making painting seamless as a standalone refresh or the final stage of a turnkey interior project.',
    ],
    offerings: [
      {
        title: 'Interior Wall & Ceiling Painting',
        description:
          'Matte, silk, washable emulsion, and accent wall finishes for bedrooms, living rooms, kitchens, and ceilings.',
      },
      {
        title: 'Exterior Wall Painting',
        description:
          'Weather-resistant exterior coatings designed to handle strong Tamil Nadu sun and seasonal monsoon rain.',
      },
      {
        title: 'Crack Filling, Putty & Primer Prep',
        description:
          'Scraping flaking layers, filling hairline cracks, applying smooth wall putty, sanding, and priming for even colour.',
      },
      {
        title: 'Room Touch-Ups & Waterproofing Prep',
        description:
          'Targeted repainting after plumbing repairs, ceiling work, or tenant handover refreshes.',
      },
    ],
    highlights: [
      'Surface-first prep approach rather than painting straight over cracks or flakes',
      'Careful masking around modular kitchens, wardrobes, frames, and electrical plates',
      'Available for single-room touch-ups as well as complete villas and commercial spaces',
      'Easy coordination with false ceiling, plumbing, and woodwork schedules',
    ],
    process: [
      {
        title: 'Wall Condition Assessment',
        description: 'Inspect damp areas, peeling patches, crack depth, and paintable wall area.',
      },
      {
        title: 'Paint & Finish Selection',
        description: 'Choose interior/exterior emulsion types, colour combinations, and clear prep scope.',
      },
      {
        title: 'Masking, Putty & Priming',
        description: 'Cover furniture and floors, patch cracks, level putty, sand smoothly, and prime walls.',
      },
      {
        title: 'Finish Coats & Inspection',
        description: 'Apply even topcoats, remove tape cleanly, inspect under room lighting, and tidy up.',
      },
    ],
    faqs: [
      {
        question: 'Can I book painters in Erode for just one bedroom or touch-up work?',
        answer:
          'Yes. Alongside full-home interior and exterior repainting, we coordinate smaller touch-ups for single rooms, rental turnovers, or areas repaired after plumbing and electrical work.',
      },
      {
        question: 'Should plumbing leaks be fixed before painting a damp wall?',
        answer:
          'Yes. Always resolve pipe leaks or exterior seepage first and let the masonry dry completely—otherwise new paint will blister or peel again quickly.',
      },
      {
        question: 'Do you paint newly finished gypsum false ceilings?',
        answer:
          'Yes. We prime and finish gypsum and POP false ceilings so cove lighting reflects evenly without brush marks or patchiness.',
      },
    ],
    relatedSlugs: ['false-ceiling', 'interior-design', 'cleaning', 'plumbing'],
    extendedCoverage: true,
    lastModified: '2026-12-31',
  },
  {
    slug: 'ac-service',
    name: 'AC Service & Repair in Erode',
    shortName: 'AC Service',
    group: 'repairs',
    groupLabel: 'Home Repairs & Appliances',
    bookingCat: 'ac-service',
    serviceCategory: 'AC & Appliances',
    serviceType: 'Air Conditioner Service & Repair',
    seoTitle: 'AC Service & Repair in Erode',
    metaDescription:
      'Verified AC technicians in Erode for split and window AC cleaning, cooling repair, gas refilling inspection, water leakage fixes, and routine maintenance.',
    primaryKeyword: 'AC service in Erode',
    secondaryKeywords: [
      'AC repair Erode',
      'air conditioner maintenance Erode',
      'AC gas refilling Erode',
      'AC & Appliances',
      'AC & Appliances in Erode',
      'AC & Appliances Tamil Nadu',
    ],
    h1: 'AC Service, Cleaning & Repair in Erode',
    eyebrow: 'Split & Window AC Technicians',
    intro:
      'Erode summers push air conditioners hard. Regular filter and coil cleaning keeps cooling strong and electricity bills under control. Book verified AC technicians in Erode through Vikasa Services for jet servicing, cooling fault diagnosis, drain leak fixes, and gas refilling checks.',
    overviewParagraphs: [
      'Dust-choked indoor filters and clogged outdoor condenser fins force your AC compressor to run longer while delivering weak airflow. Scheduled preventive cleaning helps restore cooling efficiency and extends unit life across both homes and offices.',
      'If your AC is blowing warm air, dripping water indoors, making unusual noise, or tripping the breaker, our coordinator matches your request with a verified technician who diagnoses the issue transparently before any gas charging or part replacement.',
    ],
    offerings: [
      {
        title: 'AC Deep Cleaning & Jet Service',
        description:
          'Indoor coil, blower, filter, and outdoor condenser cleaning to clear trapped dust and restore smooth airflow.',
      },
      {
        title: 'AC Not Cooling & Fault Repair',
        description:
          'Troubleshooting weak cooling, thermostat/sensor errors, capacitor issues, fan motor faults, and abnormal noise.',
      },
      {
        title: 'AC Gas Refilling & Leak Inspection',
        description:
          'Pressure checking, leak inspection on joints and coils, and refrigerant refilling only when required.',
      },
      {
        title: 'Indoor Water Leakage & Drain Clearing',
        description:
          'Clearing blocked drain pipes, checking indoor unit slope, and resealing insulated copper lines.',
      },
    ],
    highlights: [
      'Leak check recommended before refrigerant top-up so gas is not wasted',
      'Tidy indoor cleaning practices to protect painted walls and bedroom furniture',
      'Works across common split and window AC units used in residences and shops',
      'Central coordinator dispatch with verified local AC technicians in Erode',
    ],
    process: [
      {
        title: 'Book AC Service or Repair',
        description: 'Share AC type (split/window) and symptom—routine cleaning, low cooling, noise, or leak.',
      },
      {
        title: 'Coordinator Scheduling',
        description: 'We confirm your location in Erode and preferred appointment window over phone.',
      },
      {
        title: 'Inspection & Servicing',
        description: 'Technician cleans coils/filters or runs cooling, pressure, and electrical checks.',
      },
      {
        title: 'Cooling & Drain Verification',
        description: 'Confirm vent air temperature, steady airflow, and clean drain flow before completion.',
      },
    ],
    faqs: [
      {
        question: 'How often should an AC be serviced in Erode?',
        answer:
          'For regular residential use in dusty, warm conditions like Erode, servicing the AC every 4 to 6 months—ideally before peak summer—helps maintain cooling efficiency and reduce power draw.',
      },
      {
        question: 'Why is my split AC leaking water inside the room?',
        answer:
          'Indoor dripping is most commonly caused by a clogged condensate drain line, dirt buildup on the cooling coil, or an improper unit slope. Clearing the drain tray and pipe usually resolves the issue.',
      },
      {
        question: 'Do I always need AC gas refilling during routine service?',
        answer:
          'No. Refrigerant operates in a sealed loop. Gas refilling is only needed if there is a leak or genuine pressure drop—our technician checks pressure first rather than recommending unnecessary refills.',
      },
    ],
    relatedSlugs: ['washing-machine-repair', 'electrical', 'cleaning', 'plumbing'],
    extendedCoverage: false,
    lastModified: '2026-12-31',
  },
  {
    slug: 'washing-machine-repair',
    name: 'Washing Machine Repair in Erode',
    shortName: 'Washing Machine Repair',
    group: 'repairs',
    groupLabel: 'Home Repairs & Appliances',
    bookingCat: 'ac-appliances',
    serviceCategory: 'AC & Appliances',
    serviceType: 'Washing Machine Repair',
    seoTitle: 'Washing Machine Repair in Erode',
    metaDescription:
      'Doorstep washing machine repair in Erode for front-load, top-load, and semi-automatic units—drain, spin, inlet valve, vibration, and error troubleshooting.',
    primaryKeyword: 'washing machine repair Erode',
    secondaryKeywords: [
      'home appliance repair Erode',
      'AC service in Erode',
      'AC & Appliances',
      'AC & Appliances Erode',
    ],
    h1: 'Washing Machine Repair & Service in Erode',
    eyebrow: 'Front-Load, Top-Load & Semi-Automatic',
    intro:
      'When your washing machine stops spinning, refuses to drain, vibrates violently, or fails to take in water, hauling it to a workshop is rarely practical. Vikasa dispatches verified appliance technicians to your doorstep in Erode for clear diagnosis and dependable repair.',
    overviewParagraphs: [
      'Hard water scaling, blocked drain pumps, worn shock absorbers, loose belts, and faulty inlet solenoid valves are among the most common reasons machines fail during everyday laundry cycles. Early inspection prevents smaller faults from straining the motor or control board.',
      'Tell our coordinator your machine type and symptom when booking so the assigned technician arrives prepared for fast on-site troubleshooting in Erode and nearby localities.',
    ],
    offerings: [
      {
        title: 'Drum Not Spinning & Agitation Faults',
        description:
          'Inspecting drive belts, lid/door switches, motor capacitors, couplings, and spin-cycle sensor faults.',
      },
      {
        title: 'Water Inlet & Drainage Issues',
        description:
          'Fixing slow filling, inlet valve blockages, jammed drain pumps, kinked outlet hoses, and error codes.',
      },
      {
        title: 'Excessive Vibration & Noise Repair',
        description:
          'Levelling feet, drum bearing assessment, suspension rod checks, and dampening fixes.',
      },
      {
        title: 'Power, Door Lock & Panel Checks',
        description:
          'Diagnosing door latch interlocks, power cords, water-level pressure switches, and control-panel symptoms.',
      },
    ],
    highlights: [
      'Convenient doorstep inspection so heavy machines stay right in your utility area',
      'Covers front-load, top-load fully automatic, and semi-automatic machines',
      'Coordinated dispatch keeping your contact details private and protected',
      'Easy pairing with plumbing inlet/outlet checks if low water pressure is the real cause',
    ],
    process: [
      {
        title: 'Share Machine Type & Symptom',
        description: 'Select AC & Appliances when booking and note whether it is front-load, top-load, or semi-automatic.',
      },
      {
        title: 'Coordinator Call',
        description: 'Confirm your Erode address, machine brand, and preferred inspection window.',
      },
      {
        title: 'On-Site Fault Diagnosis',
        description: 'Technician checks water inlet, drain pump, door switch, belt, and electrical continuity.',
      },
      {
        title: 'Test Cycle & Handover',
        description: 'Run a test fill/spin/drain check to confirm smooth operation before closing the job.',
      },
    ],
    faqs: [
      {
        question: 'My washing machine shows a water inlet error. Is it always a machine fault?',
        answer:
          'Not always. Low overhead tank pressure, a closed angle valve, or a clogged mesh filter inside the inlet hose can trigger inlet errors. Checking the tap filter and water supply first is always part of proper diagnosis.',
      },
      {
        question: 'Do you service both top-load and front-load washing machines in Erode?',
        answer:
          'Yes. Our appliance technician network handles top-load, front-load, and semi-automatic washing machine issues including drainage, spin, vibration, and inlet valve faults.',
      },
      {
        question: 'How quickly can I schedule a washing machine check in Erode?',
        answer:
          'Submit a request at /request or call +91 98656 52420. Our coordinator verifies technician availability in your area and confirms the earliest practical visit window.',
      },
    ],
    relatedSlugs: ['ac-service', 'plumbing', 'electrical', 'cleaning'],
    extendedCoverage: false,
    lastModified: '2026-12-31',
  },
  {
    slug: 'cleaning',
    name: 'Home Cleaning Services in Erode',
    shortName: 'Cleaning Services',
    group: 'finishing',
    groupLabel: 'Painting & Cleaning',
    bookingCat: 'cleaning',
    serviceCategory: 'Deep Cleaning',
    serviceType: 'Home Deep Cleaning',
    seoTitle: 'Home Cleaning Services in Erode',
    metaDescription:
      'Verified home cleaning services in Erode for bathroom deep cleaning, kitchen degreasing, water tank cleaning, and post-renovation cleanups.',
    primaryKeyword: 'home cleaning services Erode',
    secondaryKeywords: [
      'bathroom cleaning Erode',
      'kitchen deep cleaning Erode',
      'water tank cleaning Erode',
      'Deep Cleaning',
      'Deep Cleaning in Erode',
      'Deep Cleaning Tamil Nadu',
    ],
    h1: 'Home, Bathroom, Kitchen & Water Tank Cleaning in Erode',
    eyebrow: 'Deep Cleaning & Sanitization',
    intro:
      'Hard-water tile scaling, stubborn kitchen chimney grease, and sediment inside overhead water tanks build up quietly over months. Book verified cleaning teams in Erode through Vikasa Services for thorough bathroom, kitchen, and water tank cleaning.',
    overviewParagraphs: [
      'Routine daily mopping cannot cut through baked-on oil around gas hobs, yellow hard-water stains on glass partitions and taps, or algae and silt settled at the bottom of overhead syntax and concrete tanks. Targeted deep cleaning restores hygiene and keeps fixtures looking newer for longer.',
      'We also coordinate move-in and post-renovation cleanups following painting, false ceiling, or modular carpentry work so new homes in Erode feel crisp and ready to occupy.',
    ],
    offerings: [
      {
        title: 'Bathroom Deep Cleaning',
        description:
          'Scrubbing floor and wall tiles, removing hard-water scaling from taps and fittings, WC sanitization, mirrors, and exhaust fans.',
      },
      {
        title: 'Kitchen Deep Cleaning & Degreasing',
        description:
          'Clearing oil buildup from backsplash tiles, countertop corners, sink areas, cabinet exteriors, and exhaust zones.',
      },
      {
        title: 'Water Tank Cleaning',
        description:
          'Draining, sludge removal, manual wall scrubbing, rinsing, and hygienic cleaning of overhead residential water tanks.',
      },
      {
        title: 'Post-Interior & Move-In Cleanup',
        description:
          'Fine sawdust removal, floor wiping, and surface detailing after carpentry, painting, or home renovation.',
      },
    ],
    highlights: [
      'Surface-safe cleaning approach protecting acrylic shutters, laminates, and chrome taps',
      'Practical coordination for tank draining timing so household water supply is minimally disrupted',
      'Ideal before festivals, family functions, tenant move-ins, or interior handover',
      'Served across Erode city, Perundurai, Thindal, Bhavani, Chithode, and surrounding localities',
    ],
    process: [
      {
        title: 'Select Cleaning Scope',
        description: 'Book under Cleaning and mention bathroom count, kitchen condition, or water tank capacity.',
      },
      {
        title: 'Timing & Water Prep Check',
        description: 'Our coordinator confirms the visit slot and water/tank draining readiness.',
      },
      {
        title: 'Thorough Deep Cleaning',
        description: 'Assigned team scrubs tiles, degreases surfaces, or clears tank sediment systematically.',
      },
      {
        title: 'Walkthrough & Handover',
        description: 'Inspect corners, drains, taps, and finished surfaces before completion.',
      },
    ],
    faqs: [
      {
        question: 'Can I book standalone bathroom or water tank cleaning in Erode?',
        answer:
          'Yes. You do not need to book a full-house package—you can schedule individual bathroom deep cleaning, kitchen degreasing, or overhead water tank cleaning based on need.',
      },
      {
        question: 'How often should an overhead water tank be cleaned?',
        answer:
          'Depending on local water hardness and bore/municipal supply, residential overhead tanks are commonly cleaned every 6 months to prevent silt, odour, and algae accumulation.',
      },
      {
        question: 'Are safe cleaning practices used around modular kitchen finishes?',
        answer:
          'Yes. Harsh abrasive pads and strong acids can scratch acrylic shutters or damage chrome plating, so surfaces are matched with appropriate gentle degreasing and wiping methods.',
      },
    ],
    relatedSlugs: ['plumbing', 'painting', 'modular-kitchen', 'interior-design'],
    extendedCoverage: false,
    lastModified: '2026-12-31',
  },
];

export const SERVICE_GROUPS: { id: ServiceGroup; label: string; description: string }[] = [
  {
    id: 'interiors',
    label: 'Turnkey Interiors & Modular Spaces',
    description: 'Interior Design: end-to-end 3D design, IS:710 BWP marine plywood kitchens, wardrobes, TV units, and false ceilings.',
  },
  {
    id: 'woodwork',
    label: 'Carpentry & Plywood Work',
    description: 'Carpentry & Plywood Work: on-demand door, lock, and furniture repairs plus custom-sized plywood fabrication.',
  },
  {
    id: 'repairs',
    label: 'Electrical, Plumbing & Appliances',
    description: 'Background-verified technicians for Electrical & Lighting, Plumbing, and AC & Appliances repairs and seasonal maintenance.',
  },
  {
    id: 'finishing',
    label: 'Painting & Wall Finish & Deep Cleaning',
    description: 'Surface-prepared Painting & Wall Finish and hygienic Deep Cleaning for bathrooms, kitchens, and water tanks.',
  },
];

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  return SERVICE_PAGES.find((s) => s.slug === slug);
}

export function getRelatedServices(service: ServicePageData): ServicePageData[] {
  return service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is ServicePageData => Boolean(s));
}
