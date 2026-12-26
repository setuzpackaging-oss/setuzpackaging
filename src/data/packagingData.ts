export type ProductCategory = 'all' | 'packaging' | 'printing' | 'materials' | 'marketing';

export interface ProductItem {
  id: string;
  title: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  shortDesc: string;
  description: string;
  image?: string;
  imageBg?: string;
  imagePosition?: string;
  cardImageClass?: string;
  modalImagePosition?: string;
  modalImageFit?: 'cover' | 'contain';
  diagram?: 'eflute' | 'materials' | 'marketing' | 'rigid';
  featured?: boolean;
  leadTime: string;
  moq: string;
  specs: { label: string; value: string }[];
  finishes: string[];
  applications: string[];
}

export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  compliance: string;
  solutions: string[];
  metrics: { label: string; value: string }[];
}

export interface MachineItem {
  id: string;
  name: string;
  category: string;
  spec: string;
  benefit: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subcopy: string;
  image: string;
  ctaLabel: string;
  target: string;
}

export interface PillarItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  sector: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'concept',
    eyebrow: 'From Concept to Creation',
    headline: 'Packaging built to blend safety, quality, and appeal.',
    subcopy:
      'SetuzPackaging delivers end-to-end B2B printing and packaging solutions — corrugated boxes, mono cartons, flexible pouches, labels, and custom rigid packaging.',
    image: '/src/assets/images/hero_teal_packaging_1798046775764.jpg',
    ctaLabel: 'Request a Quote',
    target: '#contact',
  },
  {
    id: 'labels',
    eyebrow: 'Precision Roll Labels & Security',
    headline: 'High-speed rotary labels with holographic protection.',
    subcopy:
      'Automated 6-color flexo printing paired with in-line rotary punching up to 60 mtrs/min and hologram transfer systems for pharma, food, and FMCG brands.',
    image: '/src/assets/images/product_teal_labels_1798046778097.jpg',
    ctaLabel: 'Explore Labels',
    target: '#products',
  },
  {
    id: 'infrastructure',
    eyebrow: 'Industrial Manufacturing Scale',
    headline: '25,00,000 sq. mtr monthly printing and packaging capacity.',
    subcopy:
      'Powered by dual automated 6-color presses, RK & Multitec lines, web aligners, and closed-loop HMI controls for repeatable color accuracy across every batch.',
    image: '/src/assets/images/facility_teal_press_1798046778416.jpg',
    ctaLabel: 'View Machinery',
    target: '#infrastructure',
  },
];

export const CAPACITY_STATS = [
  { value: '25,00,000', unit: 'Sq. Mtr / Month', label: 'Printing & Packaging Capacity' },
  { value: '20L+', unit: 'Units / Month', label: 'Offset Printing Capacity' },
  { value: '18', unit: 'Campaigns / Month', label: 'Corporate Gifting Runs' },
  { value: '60', unit: 'Mtrs / Min', label: 'Online Rotary Punching Speed' },
];

export const WHY_CHOOSE_PILLARS: PillarItem[] = [
  {
    id: 'end-to-end',
    number: '01',
    title: 'End-to-End Under One Roof',
    description:
      'Structural CAD dielines, pre-press proofing, multi-color printing, lamination, die-cutting, and dispatch handled seamlessly by a single team.',
  },
  {
    id: 'machinery',
    number: '02',
    title: 'Automated 6-Color Precision',
    description:
      'Dual 6-color presses, RK & Multitec lines, and closed-loop HMI controls keep Pantone registration tight from sample run to bulk repeat.',
  },
  {
    id: 'compliance',
    number: '03',
    title: 'Safety & Regulatory Ready',
    description:
      'FSSAI-compliant food-grade barrier films, low-migration inks, Braille-embossed pharma cartons, and holographic anti-counterfeit transfers.',
  },
  {
    id: 'turnaround',
    number: '04',
    title: 'Reliable Pan-India Supply',
    description:
      'Structured buffer inventory options, burst-strength batch QC, and predictable dispatch windows built around your production schedule.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Moving our spice pouches and master shipping cartons to SetuzPackaging cut vendor coordination time in half and eliminated color shade drift across repeat monthly orders.',
    author: 'Nikhil Kulkarni',
    role: 'Head of Procurement',
    company: 'Sahyadri Foods & Spices',
    sector: 'Food & Beverages',
  },
  {
    id: 't2',
    quote:
      'Their Braille-embossed mono cartons and holographic security seals passed our QA line audit on the first trial with zero auto-cartoner jams over six consecutive batches.',
    author: 'Dr. Meera Joshi',
    role: 'Packaging Quality Lead',
    company: 'Arogya Lifesciences',
    sector: 'Pharmaceuticals',
  },
  {
    id: 't3',
    quote:
      'For our annual festive corporate gifting rollout, the rigid magnetic boxes with gold foil stamping delivered a consistent premium finish across all 4,500 kits ahead of schedule.',
    author: 'Siddharth Patwardhan',
    role: 'Brand Operations Manager',
    company: 'Kore Enterprise Solutions',
    sector: 'Corporate Gifting',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'corrugated-boxes',
    title: 'Corrugated Shipping Boxes',
    category: 'packaging',
    categoryLabel: 'Packaging',
    shortDesc: '3-ply, 5-ply, and 7-ply heavy-duty master shippers engineered for high burst strength and export transit.',
    description:
      'Engineered from virgin and high-strength recycled kraft liners, our corrugated master cartons protect bulk shipments across warehousing, stacking, and long-haul transport. Available in custom RSC, die-cut, and palletized configurations with sharp multi-color flexo branding.',
    image: '/assets/aistudio/img_1_ce794049.jpg',
    imagePosition: 'object-center',
    featured: true,
    leadTime: '5–7 business days',
    moq: '500 units',
    specs: [
      { label: 'Ply Structure', value: '3-Ply, 5-Ply & 7-Ply' },
      { label: 'Kraft GSM', value: '120 to 250 GSM (18–32 BF)' },
      { label: 'Flute Options', value: 'A, B, C, E & BC Double Wall' },
      { label: 'Printing', value: 'Up to 6-Color Flexo or Litho-Lam' },
    ],
    finishes: ['Moisture-Barrier Coating', 'Aqueous Varnish', 'Foil Accent Strips', 'Custom Die-Cut Inserts'],
    applications: ['Industrial Freight', 'E-Commerce Fulfillment', 'FMCG Master Cartons', 'Export Crating'],
  },
  {
    id: 'mono-cartons',
    title: 'Printed Mono Cartons',
    category: 'packaging',
    categoryLabel: 'Packaging',
    shortDesc: 'Precision offset-printed folding cartons for pharma, cosmetics, food, and retail shelf appeal.',
    description:
      'Manufactured on automated multi-color offset presses with tight die-cut tolerances for high-speed auto-cartoning lines. Our mono cartons combine structural accuracy with rich color reproduction, Braille embossing, and tamper-evident locking flaps.',
    image: '/src/assets/images/product_teal_mono_cartons_1798046774679.jpg',
    featured: true,
    leadTime: '6–8 business days',
    moq: '2,000 units',
    specs: [
      { label: 'Paperboard', value: 'FBB, SBS, Duplex & Cyber XL' },
      { label: 'Thickness', value: '250 to 450 GSM' },
      { label: 'Print Quality', value: 'Offset + Pantone Spot Matching' },
      { label: 'Lock Styles', value: 'Reverse Tuck, Crash Lock, Auto-Bottom' },
    ],
    finishes: ['Matte / Velvet Lamination', 'Hot Gold Foil Stamping', 'Spot UV', 'Embossing & Debossing'],
    applications: ['Pharmaceuticals', 'Nutraceuticals', 'Personal Care', 'Confectionery & Tea'],
  },
  {
    id: 'flexible-pouches',
    title: 'Flexible Pouches & Barrier Films',
    category: 'packaging',
    categoryLabel: 'Packaging',
    shortDesc: 'Food-grade laminated stand-up pouches, zipper packs, and nitrogen-flush barrier rolls.',
    description:
      'Multi-layer barrier laminates designed to lock in aroma, extend shelf life, and resist moisture and oxygen ingress. Built for automated FFS roll-stock lines as well as pre-formed stand-up gusset, flat-bottom, and spout pouches.',
    image: '/assets/aistudio/img_3_cb5d2754.jpg',
    imageBg: 'bg-white',
    imagePosition: 'object-[50%_70%]',
    modalImageFit: 'contain',
    featured: true,
    leadTime: '10–14 business days',
    moq: '5,000 pouches',
    specs: [
      { label: 'Laminate Structure', value: 'PET / MET-PET / PE / Foil / Kraft' },
      { label: 'Thickness', value: '75 to 160 Micron' },
      { label: 'Barrier Grade', value: 'High-OTR & WVTR Protection' },
      { label: 'Safety Standard', value: 'FSSAI Food-Grade Certified Inks' },
    ],
    finishes: ['Matte Tactile Varnish', 'Clear Die-Cut Window', 'Resealable Zipper', 'Tear Notch & Hang Hole'],
    applications: ['Coffee & Spices', 'Dry Fruits & Snacks', 'Agri-Seeds', 'Health Powders'],
  },
  {
    id: 'labels-stickers',
    title: 'Labels & Specialty Printing',
    category: 'printing',
    categoryLabel: 'Printing',
    shortDesc: 'Automated roll-fed adhesive labels, waterproof BOPP stickers, and holographic tamper seals.',
    description:
      'Rotary-punched self-adhesive labels wound to exact core diameters and unwind directions for effortless high-speed applicator integration. Available with variable barcode printing, cold/hot gold foiling, and anti-counterfeit hologram transfers.',
    image: '/assets/aistudio/img_2_60d94bb7.jpg',
    imageBg: 'bg-[#A6C0BD]',
    imagePosition: 'object-[50%_76%]',
    modalImagePosition: 'object-[50%_74%]',
    featured: true,
    leadTime: '4–6 business days',
    moq: '2,500 labels',
    specs: [
      { label: 'Substrates', value: 'Chromo, BOPP, PET, Kraft & Metallic' },
      { label: 'Adhesives', value: 'Permanent, Freezer-Grade, Removable' },
      { label: 'Core Sizes', value: '25 mm, 40 mm & 76 mm' },
      { label: 'Punch Speed', value: 'Up to 60 Mtrs / Min Online Rotary' },
    ],
    finishes: ['Hologram Transfer', 'Gold Foil Stamping', 'Tamper-Evident Slits', 'Waterproof UV Gloss'],
    applications: ['Pharma Bottles & Vials', 'Food Jars & Cans', 'Beverages', 'Lubricants & Agro'],
  },
  {
    id: 'efluted-cartons',
    title: 'E-Fluted Litho-Laminated Cartons',
    category: 'packaging',
    categoryLabel: 'Packaging',
    shortDesc: 'Slim, crush-resistant retail cartons merging crisp offset graphics with corrugated rigidity.',
    description:
      'Ideal for direct-to-consumer mailers, electronics, glassware, and premium gift packs. E-flute construction cuts shipping volume while delivering razor-sharp offset print quality inside and out.',
    image: '/assets/aistudio/img4_63ee5b2a.jpg',
    imageBg: 'bg-[#8C6253]',
    imagePosition: 'object-[50%_62%]',
    cardImageClass: 'scale-[1.20]',
    modalImagePosition: 'object-[50%_55%]',
    leadTime: '7–10 business days',
    moq: '1,000 units',
    specs: [
      { label: 'Board Profile', value: 'E-Flute (1.5 mm) / F-Flute (0.8 mm)' },
      { label: 'Top Sheet', value: '250–300 GSM Duplex / FBB' },
      { label: 'Construction', value: 'Self-Locking Mailer or Crash Bottom' },
      { label: 'Finish Options', value: 'Inside + Outside Dual Print' },
    ],
    finishes: ['Soft-Touch Lamination', 'Spot UV', 'Metallic Gold Foil', 'Internal Partitions'],
    applications: ['D2C Subscription Boxes', 'Appliances', 'Glass & Bottles', 'Apparel'],
  },
  {
    id: 'packaging-materials',
    title: 'Packaging Materials',
    category: 'materials',
    categoryLabel: 'Materials',
    shortDesc: 'Custom-printed BOPP tapes, stretch wraps, paper void fill, and protective corner boards.',
    description:
      'Complete secondary and dispatch line consumables consolidated under one roof so your warehouse teams maintain uninterrupted packing velocity and consistent brand presentation down to the sealing tape.',
    image: '/src/assets/images/product_real_pack_materials_1798047218887.jpg',
    leadTime: '3–5 business days',
    moq: '50 rolls / bundles',
    specs: [
      { label: 'BOPP Tape Widths', value: '24 mm, 48 mm, 72 mm (42–55 Micron)' },
      { label: 'Stretch Film', value: '15–23 Micron Manual & Machine Grade' },
      { label: 'Edge Protectors', value: 'L-Profile Kraft Corner Boards' },
      { label: 'Custom Printing', value: 'Up to 3-Color Branded Sealing Tape' },
    ],
    finishes: ['Low-Noise Acrylic Adhesive', 'Tamper Security Tape', 'Recyclable Kraft Tape'],
    applications: ['3PL Warehouses', 'Dispatch Bays', 'Pallet Stabilization', 'Heavy Export'],
  },
  {
    id: 'marketing-materials',
    title: 'Marketing Materials',
    category: 'marketing',
    categoryLabel: 'Marketing',
    shortDesc: 'Brochures, leaflets, catalogues, danglers, wobblers, and POP/POS display materials to boost visibility.',
    description:
      'High-definition sheet-fed and large-format printing that keeps your retail shelves, trade shows, and distributor sales kits tightly color-matched with your primary product packaging.',
    image: '/src/assets/images/product_real_marketing_print_1798047219518.jpg',
    leadTime: '4–6 business days',
    moq: '250 copies',
    specs: [
      { label: 'Paper Stocks', value: '130–350 GSM Art Paper & Textured Card' },
      { label: 'Binding', value: 'Saddle Stitch, Perfect Bound, Wiro' },
      { label: 'Formats', value: 'Flyers, Catalogues, POS Displays' },
      { label: 'Color Match', value: 'Pantone Calibrated to Primary Packs' },
    ],
    finishes: ['Matte Aqueous', 'Gold Foil Cover', 'Die-Cut Pocket Folders', 'Spot UV'],
    applications: ['Distributor Kits', 'Trade Exhibitions', 'Retail Point-of-Sale', 'Product Launches'],
  },
  {
    id: 'rigid-packaging',
    title: 'Custom Rigid & Corporate Gift Boxes',
    category: 'packaging',
    categoryLabel: 'Packaging',
    shortDesc: 'Bespoke Kappa-board magnetic boxes, festive hampers, and molded foam/paper insert kits.',
    description:
      'Crafted from thick greyboard wrapped in textured dyed papers, linen cloth, or custom printed art sheets. Designed for corporate gifting campaigns, luxury launches, gourmet foods, and heritage brands.',
    image: '/assets/aistudio/img5_60f48980.jpg',
    imagePosition: 'object-center',
    leadTime: '10–14 business days',
    moq: '300 sets',
    specs: [
      { label: 'Core Board', value: '1.5 mm to 3 mm Virgin Greyboard' },
      { label: 'Styles', value: 'Magnetic Flip, Two-Piece, Drawer Slide' },
      { label: 'Inserts', value: 'EVA Foam, Velvet Tray, Molded Pulp' },
      { label: 'Capacity', value: '18+ Corporate Campaigns / Month' },
    ],
    finishes: ['Metallic Gold Foil', 'Blind Debossing', 'Ribbon Pull Tabs', 'Textured Specialty Wrap'],
    applications: ['Corporate Gifting', 'Gourmet Hampers', 'Cosmetics & Fragrance', 'Electronics'],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'food-beverage',
    name: 'Food & Beverages',
    summary:
      'Shelf-ready pouches, mono cartons, grease-resistant wrappers, and waterproof jar labels produced with food-safe low-migration inks.',
    compliance: 'FSSAI-compliant barrier films & food-grade ink systems',
    solutions: [
      'High-barrier stand-up zipper pouches for spices, coffee, and dry snacks',
      'Printed beverage bottle BOPP & shrink sleeve roll labels',
      'Food-safe coated folding cartons for confectionery, tea, and bakery',
      'Tamper-evident cap seals and batch-code printable panels',
    ],
    metrics: [
      { label: 'Shelf-Life Extension', value: 'Up to 18 months' },
      { label: 'Ink Standard', value: 'Low-migration food grade' },
    ],
  },
  {
  id: 'cafe',
  name: 'Cafes',
  summary:
    'Premium packaging for coffee, bakery and cafe brands, from cups and sleeves to takeaway boxes and pouches.',
  compliance: 'Food-safe, grease-resistant materials',
  solutions: [
    'Custom printed coffee cups and sleeves',
    'Takeaway boxes, bags and wrapping sheets',
    'Coffee pouches with degassing valves',
    'Stickers, labels and loyalty cards',
  ],
  metrics: [
    { label: 'Print Quality', value: 'High-definition' },
    { label: 'Material', value: 'Food-safe' },
  ],
},
  {
    id: 'pharma',
    name: 'Pharmaceuticals',
    summary:
      'Precision pharma-grade mono cartons, tamper-proof seals, holographic anti-counterfeit transfers, and regulatory-ready bottle labels.',
    compliance: 'High-accuracy HMI verification & batch traceability',
    solutions: [
      'Braille-embossed mono cartons with tight auto-cartoner creases',
      'Hologram transfer security labels to prevent counterfeiting',
      'Pharma-grade inserts, leaflets, and patient information folders',
      'Serialized barcode & QR tracking labels for regulatory audits',
    ],
    metrics: [
      { label: 'Color Accuracy', value: 'Delta-E < 1.5 Pantone' },
      { label: 'Security Options', value: 'Hologram & void seals' },
    ],
  },
  {
    id: 'fmcg',
    name: 'FMCG & Personal Care',
    summary:
      'High-volume, vibrant retail packaging engineered for crisp shelf impact, rapid campaign turnarounds, and nationwide distribution.',
    compliance: 'Automated 6-color high-speed consistency across repeat batches',
    solutions: [
      'Matte-laminated & gold-foiled cartons for skincare and grooming',
      'Roll-fed high-speed labels matched to automated bottling lines',
      'Multipack promotional sleeves and festive retail combo boxes',
      'Shelf-ready display trays and corrugated master shippers',
    ],
    metrics: [
      { label: 'Monthly Output', value: '20L+ offset cartons' },
      { label: 'Repeat Turnaround', value: '5–7 business days' },
    ],
  },
  {
    id: 'agriculture',
    name: 'Agriculture & Seeds',
    summary:
      'Moisture-resistant, puncture-tough flexible pouches, bucket labels, and kraft shipping cartons built for rugged rural supply chains.',
    compliance: 'Weatherproof lamination & UV-resistant ink durability',
    solutions: [
      'Multi-layer laminated pouches for hybrid seeds and micronutrients',
      'Chemical-resistant adhesive labels for agrochemical containers',
      'Heavy-duty stitched or reinforced corrugated fertilizer boxes',
      'Anti-duplication holographic authentication seals',
    ],
    metrics: [
      { label: 'Moisture Barrier', value: 'Multi-layer MET-PET' },
      { label: 'Print Durability', value: 'Abrasion & UV tested' },
    ],
  },
  {
    id: 'industrial',
    name: 'Industrial Sectors',
    summary:
      'Heavy-duty corrugated, double-wall export cartons, edge protectors, and branded dispatch consumables built to carry heavy loads safely.',
    compliance: 'ECT & Burst-Factor tested prior to every bulk dispatch',
    solutions: [
      '5-ply and 7-ply heavy corrugated export cartons with partitions',
      'Oil- and grease-resistant component labels for auto parts',
      'Custom-printed BOPP sealing tapes and stretch pallet wraps',
      'Die-cut E-flute kits for hardware, tools, and electrical spares',
    ],
    metrics: [
      { label: 'Board Strength', value: 'Up to 32 BF / 7-Ply' },
      { label: 'Testing', value: 'Burst & stack verified' },
    ],
  },
];

export const MACHINES: MachineItem[] = [
  {
    id: 'flexo-6c',
    name: 'Dual Automated 6-Color Presses',
    category: 'Printing',
    spec: '2 Units · Full Servo Registration',
    benefit: 'Consistent Pantone color matching across large-volume labels and flexible runs.',
  },
  {
    id: 'rk-multitec',
    name: 'RK & Multitec Printing Lines',
    category: 'Flexo & Offset',
    spec: 'Multi-substrate Roll & Sheet',
    benefit: 'Seamless switching between BOPP, chromo paper, metallic film, and coated board.',
  },
  {
    id: 'rotary-punch',
    name: 'Online Rotary Punching Units',
    category: 'Converting',
    spec: '3 Units · Up to 60 Mtrs / Min',
    benefit: 'Burr-free die-cutting, slitting, and matrix stripping at sustained line speeds.',
  },
  {
    id: 'hologram',
    name: 'Hologram Transfer Machines',
    category: 'Security',
    spec: 'In-line Micro-Registration',
    benefit: 'Embedded gold foil and security holograms protecting pharma and FMCG brands.',
  },
  {
    id: 'hmi-align',
    name: 'Web Aligners & HMI Controls',
    category: 'Automation',
    spec: 'Digital Closed-Loop Inspection',
    benefit: 'Minimal wastage, tighter tolerances, and traceable batch inspection reports.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Concept & Structural Brief',
    description:
      'Share product weight, dimensions, shelf goals, and volume. Our packaging engineers recommend the optimal board grade, film structure, and cost-efficient dieline.',
  },
  {
    number: '02',
    title: 'Pre-Press & Physical Sample',
    description:
      'Approve 3D artwork layouts, Pantone ink proofs, and a white or printed physical dummy tested directly against your product and shipping requirements.',
  },
  {
    number: '03',
    title: 'Automated Production Run',
    description:
      'Orders enter our 6-color automated presses, online rotary die-cutters, lamination bays, and foil/hologram transfer lines under calibrated HMI monitoring.',
  },
  {
    number: '04',
    title: 'Quality Check & Dispatch',
    description:
      'Every lot clears burst-strength, GSM, adhesion, and print-registration checks before palletized shrink-wrapping and timely pan-India delivery.',
  },
];

export const FAQS = [
  {
    q: 'What is the typical minimum order quantity (MOQ)?',
    a: 'MOQs depend on packaging type: rigid gift boxes start at 300 sets, corrugated shipping boxes at 500 units, mono cartons at 2,000 units, adhesive roll labels at 2,500 pieces, and custom printed pouches at 5,000 units.',
  },
  {
    q: 'Can you develop custom dielines and physical samples before bulk production?',
    a: 'Yes. Before starting a bulk run, we prepare structural CAD dielines, digital color proofs, and physical sample mockups so your team can verify exact sizing, lock fit, and print finish.',
  },
  {
    q: 'Do you support food-grade and pharmaceutical compliance?',
    a: 'Yes. Our food packaging uses low-migration, FSSAI-compliant barrier films and inks, while pharma cartons and labels support Braille embossing, batch serialization panels, and holographic tamper-evident seals.',
  },
  {
    q: 'How fast is turnaround from artwork approval to dispatch?',
    a: 'Standard adhesive labels and packaging materials ship in 3–6 business days. Corrugated and mono cartons typically take 5–8 business days, while custom laminated pouches and rigid boxes take 10–14 business days.',
  },
];
