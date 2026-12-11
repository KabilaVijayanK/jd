export interface ProductItem {
  name: string;
  note: string;
  specStatus: string;
  image: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  credit: string;
  creditUrl: string;
}

export interface ProductCategory {
  id: string;
  slug: string;
  code: string;
  title: string;
  image: ProductImage;
  shortDescription: string;
  fullDescription: string;
  materialsNote: string;
  items: ProductItem[];
  drawingNote: string;
  relevantIndustries: string[];
  seoTitle?: string;
  metaDescription?: string;
  h1?: string;
  processSteps?: string[];
  whyBuy?: string[];
  quoteNote?: string;
  faqs?: FaqItem[];
}

export interface IndustryItem {
  id: string;
  code: string;
  title: string;
  verificationStatus: 'confirmed' | 'pending_verification';
  verificationLabel: string;
  description: string;
  componentCategories: { label: string; categoryId: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}
export const COMPANY_FACTS = {
  name: 'J.D. Associates',
  businessType: 'Manufacturer',
  legalStatus: 'Partnership Firm',
  location: 'Faridabad, Haryana, India',
  address: {
    line: 'Plot No. 6/15, Main Pali Bhakri Road, NIT Faridabad, Haryana – 121001, India',
    confirmed: true,
    statusLabel: 'Factory address',
  },
  contacts: {
    phone: '9810170102 / 9999517107',
    email: 'JDCNC2010@gmail.com / JDNPD2013@gmail.com',
    whatsapp: '9810170102',
    confirmed: true,
  },
  materials: ['Steel', 'Stainless Steel', 'Brass', 'Copper', 'Aluminium'],
  machineryBrands: [
    {
      brand: 'Fanuc',
      role: 'CNC control systems and high-accuracy machining automation',
    },
    {
      brand: 'LMW',
      role: 'CNC turning centers and vertical machining infrastructure',
    },
    {
      brand: 'Ace',
      role: 'Precision CNC lathes and multi-axis turning operations',
    },
    {
      brand: 'Jyoti',
      role: 'CNC machining centers for complex automotive geometries',
    },
  ],
  machineEntries: [
    { name: 'CNC Turning', quantity: 11, manufacturer: 'Profile to confirm', capacity: 'Profile to confirm' },
    { name: 'VMC', quantity: 4, manufacturer: 'Profile to confirm', capacity: 'Profile to confirm' },
    { name: 'Traub', quantity: 20, manufacturer: 'Profile to confirm', capacity: 'Profile to confirm' },
    { name: 'Production Lathe', quantity: 4, manufacturer: 'Profile to confirm', capacity: 'Profile to confirm' },
    { name: 'Drill Machines', quantity: 20, manufacturer: 'Profile to confirm', capacity: 'Profile to confirm' },
    { name: 'Grinding Machines', quantity: 8, manufacturer: 'Profile to confirm', capacity: 'Profile to confirm' },
    { name: 'Laser Machine', quantity: 1, manufacturer: 'Profile to confirm', capacity: 'Profile to confirm' },
    { name: 'Welding Machines', quantity: 2, manufacturer: 'Profile to confirm', capacity: 'Profile to confirm' },
    { name: '350 Ton Hydraulic Press', quantity: null, manufacturer: 'Profile to confirm', capacity: '350 Ton' },
    { name: 'Mechanical Press', quantity: null, manufacturer: 'Profile to confirm', capacity: 'Profile to confirm' },
    { name: 'Welding SPM Machine', quantity: null, manufacturer: 'Profile to confirm', capacity: 'Profile to confirm' },
    { name: 'Digital Profile Projector', quantity: null, manufacturer: 'Profile to confirm', capacity: 'Profile to confirm' },
    { name: 'Surface Roughness Tester', quantity: null, manufacturer: 'Profile to confirm', capacity: 'Profile to confirm' },
    { name: 'Hardness Tester', quantity: null, manufacturer: 'Profile to confirm', capacity: 'Profile to confirm' },
  ],
};

export const COMPANY_HIGHLIGHTS = [
  {
    code: '01',
    metric: 14,
    isNumeric: true,
    title: 'Machine Categories',
    subtitle: 'Manufacturing categories listed in the company profile.',
  },
  {
    code: '02',
    metric: 94,
    isNumeric: true,
    title: 'Listed Machine Units',
    subtitle: 'Verified total of listed machine units.',
  },
  {
    code: '03',
    metric: 11,
    isNumeric: true,
    title: 'CNC Turning Machines',
    subtitle: 'CNC turning capacity in the manufacturing setup.',
  },
  {
    code: '04',
    metric: 4,
    isNumeric: true,
    title: 'VMC Machines',
    subtitle: 'Vertical machining capacity in the manufacturing setup.',
  },
];

export const CUSTOMER_LOGOS = [
  { name: 'EFACEC', src: '/clients/client1.jpeg' },
  { name: 'C-SEC', src: '/clients/client2.jpeg' },
  { name: 'Baroda Moulds & Dies', src: '/clients/client3.jpeg' },
  { name: 'HGS', src: '/clients/client4.jpeg' },
  { name: 'Bhartia', src: '/clients/client5.jpeg' },
  { name: 'Havells', src: '/clients/client6.jpeg' },
  { name: 'Socomec', src: '/clients/client7.jpeg' },
  { name: 'Maruti Suzuki', src: '/clients/client8.jpeg' },
  { name: 'Stelmec', src: '/clients/client9.png' },
] as const;

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'precision-turned-components', slug: 'precision-turned-components', code: 'CAT-06', title: 'Precision Turned Components',
    image: { url: '/images/custom-machined-parts.jpg', alt: 'Precision turned machined components', credit: 'J.D. Associates', creditUrl: '/images/custom-machined-parts.jpg' },
    seoTitle: 'Precision Turned Components, Studs & Pins | J.D. Associates',
    metaDescription: 'Custom turned studs, knurled screws, pins and fittings in steel, stainless steel, brass and aluminium, made on CNC and automatic lathes in Faridabad.',
    h1: 'Precision Turned Components Made to Your Drawing',
    shortDescription: 'Custom studs, screws, pins and fittings turned on CNC and automatic lathes.',
    fullDescription: 'J.D. Associates turns small and medium parts from bar stock on CNC and automatic lathes, then finishes them to your drawing. The range covers studs, knurled screws, pins and small fittings used in electrical equipment, switchgear and automotive assemblies.',
    materialsNote: 'Mild steel, alloy steel, stainless steel, brass and aluminium; bright zinc plating and black finishes can be arranged.',
    drawingNote: 'Send the drawing or sample, material, quantity, thread and tolerance details, and required finish.',
    relevantIndustries: ['Electrical panels and switchgear', 'Motor and appliance assemblies', 'Automotive subassemblies', 'General engineering'],
    items: [
      { name: 'Precision Screws and Bolts', note: 'Machined screw and bolt components', specStatus: 'Drawing-based component', image: '/products/Precision Screws and Bolts.jpeg' },
      { name: 'Threaded Screws, Bolts and Fasteners', note: 'Threaded fastener assortment', specStatus: 'Drawing-based component', image: '/products/Threaded Screws, Bolts and Fasteners.jpeg' },
      { name: 'Machined Stainless Steel Threaded Component', note: 'Stainless threaded shaft component', specStatus: 'Drawing-based component', image: '/products/Machined Stainless Steel Threaded Component.jpeg' },
      { name: 'Precision Turned Pins, Studs and Bushes', note: 'Turned pins, studs and bush components', specStatus: 'Drawing-based component', image: '/products/Precision Turned Pins, Studs and Bushes.jpeg' },
      { name: 'Precision Metal Tool Pins and Components', note: 'Small machined pins and tool components', specStatus: 'Drawing-based component', image: '/products/Precision Metal Tool Pins and Components.jpeg' },
    ],
    processSteps: ['Bar stock is cut to length on a band saw.', 'Diameters, steps, grooves and tapers are turned on CNC turning machines and Traub automatic lathes.', 'Threading, knurling, cross-drilling and milling of flats are completed on the lathe or separate machines.', 'Edges are deburred, then parts are plated or blackened where the drawing specifies.', 'Dimensions, surface finish and hardness are checked in the metrology area.'],
    whyBuy: ['Made to your drawing, with samples and prints reviewed before production', 'Several turning machines available for repeat orders', 'In-house inspection at each stage', 'ISO 9001:2015 certified for precision machined components'],
    quoteNote: 'Drawing or sample, material, quantity, thread and tolerance details, and finish.',
    faqs: [
      { question: 'Can you make a part from a sample without a drawing?', answer: 'Yes. We can review the sample and prepare a drawing for your approval before production.' },
      { question: 'Which materials do you turn?', answer: 'Steel, stainless steel, brass, copper and aluminium.' },
      { question: 'Do you supply plated parts?', answer: 'Plating can be arranged for parts that require it.' },
    ],
  },
  {
    id: 'copper-brass-aluminium-electrical-components', slug: 'copper-brass-aluminium-electrical-components', code: 'CAT-05', title: 'Copper, Brass and Aluminium Electrical Components',
    image: { url: '/images/cams-and-gears.jpg', alt: 'Copper, brass and aluminium electrical components', credit: 'J.D. Associates', creditUrl: '/images/cams-and-gears.jpg' },
    seoTitle: 'Copper, Brass & Aluminium Electrical Parts | J.D. Associates',
    metaDescription: 'CNC machined brass, copper and aluminium parts, including contact terminals, bushes, bus links and rings, made to drawing in Faridabad.',
    h1: 'Copper, Brass and Aluminium Electrical Components',
    shortDescription: 'Machined non-ferrous terminals, bus links, bushes and rings for electrical assemblies.',
    fullDescription: 'Non-ferrous metals conduct electricity well and are easy to machine, so they are the usual choice for electrical contact parts, terminals and light structural parts. J.D. Associates machines brass, copper and aluminium to your drawing.',
    materialsNote: 'Brass, electrolytic copper and aluminium grades are selected to suit the part.',
    drawingNote: 'Send the drawing, required current rating, material grade and plating or tinning specification.',
    relevantIndustries: ['Switchgear', 'Electrical panels', 'Motor and power equipment', 'General electrical assemblies'],
    items: [
      { name: 'Machined Electrical Terminal and Fitting Components', note: 'Terminal and fitting components in the supplied product image', specStatus: 'Drawing-based component', image: '/products/Precision Machined Components and Fittings.jpeg' },
      { name: 'Machined Electrical Ring and Sleeve Components', note: 'Machined ring and sleeve components', specStatus: 'Drawing-based component', image: '/products/Precision Machined Metal Components.jpeg' },
      { name: 'Machined Electrical Spacer and Mounting Components', note: 'Machined spacer and mounting components', specStatus: 'Drawing-based component', image: '/products/Precision Machined Metal Components 2.jpeg' },
    ],
    processSteps: ['Rod, bar, strip or plate is selected to match the drawing.', 'Stock is cut by band saw, or flat parts are laser cut or pressed.', 'Turning, milling and drilling are performed on CNC lathes, VMC and milling machines.', 'Copper straps are bent and their ends are drilled or machined where required.', 'Parts are deburred and polished; plating or tinning is arranged only as specified.'],
    whyBuy: ['Copper, brass and aluminium work in one place', 'Turning, milling, drilling and pressing under one roof', 'Machined to drawing and inspected in-house', 'ISO 9001:2015 certified'],
    faqs: [
      { question: 'Can you make copper bus links to my drawing?', answer: 'Yes. Send the drawing with the current rating and plating requirements.' },
      { question: 'Do you offer tin or silver plating?', answer: 'Plating can be arranged for parts that need it.' },
    ],
  },
  {
    id: 'shafts-clevis-pins-bushes', slug: 'shafts-clevis-pins-bushes', code: 'CAT-04', title: 'Shafts, Clevis Pins and Bushes',
    image: { url: '/images/metal-shafts.jpg', alt: 'Precision shafts, pins and bushes', credit: 'J.D. Associates', creditUrl: '/images/metal-shafts.jpg' },
    seoTitle: 'Precision Shafts, Clevis Pins & Bushes | J.D. Associates',
    metaDescription: 'Ground and turned shafts, clevis pins, spindles and bushes in steel and aluminium, made to drawing by J.D. Associates in Faridabad.',
    h1: 'Precision Shafts, Clevis Pins and Bushes',
    shortDescription: 'Turned and ground shafts, pins and bushes for mechanisms and moving assemblies.',
    fullDescription: 'Shafts, pins and bushes carry load and guide movement inside mechanisms, so diameter, straightness and surface finish matter. J.D. Associates turns and grinds these parts to drawing, from short stepped pins to long slender shafts.',
    materialsNote: 'Mild steel, alloy steel, stainless steel and aluminium. Steel shafts can be turned, ground or heat treated.',
    drawingNote: 'Send the drawing, material grade, diameter and length tolerance, surface finish, heat treatment and quantity.',
    relevantIndustries: ['Switchgear operating mechanisms', 'Automotive assemblies', 'General machinery'],
    items: [
      { name: 'Polished Steel Shafts and Spring Components', note: 'Polished shaft and spring component group', specStatus: 'Drawing-based component', image: '/products/Polished Steel Shafts and Spring Components.jpeg' },
      { name: 'Precision Machined Bushes, Pins and Components', note: 'Machined bushes, pins and related components', specStatus: 'Drawing-based component', image: '/products/Precision Machined Bushes, Pins and Components.jpeg' },
      { name: 'Precision Lead Screw Assembly', note: 'Lead screw assembly with threaded shaft components', specStatus: 'Drawing-based assembly', image: '/products/Precision Lead Screw Assembly.jpeg' },
      { name: 'Precision Machined Pins, Bushes and Shafts', note: 'Machined pins, bushes and shaft components', specStatus: 'Drawing-based component', image: '/products/Precision Machined Pins, Bushes and Shafts.jpeg' },
    ],
    processSteps: ['Round bar is cut to length.', 'CNC turning machines cut steps, grooves and threads.', 'Keyways, flats, cross holes and yoke slots are produced on milling and drilling machines.', 'Centreless and cylindrical grinding is used for critical diameters and finished lengths.', 'Hardening or plating is arranged where the drawing requires it.'],
    whyBuy: ['Turning and grinding in one facility', 'Long shafts can be ground to the available 1200 mm capacity', 'Metrology support for hardness and surface roughness', 'ISO 9001:2015 certified'],
    quoteNote: 'Drawing, material grade, diameter and length tolerance, surface finish, heat treatment and quantity.',
    faqs: [
      { question: 'What is the longest shaft you can make?', answer: 'The cylindrical grinding capacity is listed at up to 1200 mm. Longer parts can be discussed based on the drawing.' },
      { question: 'Can you make shafts for e-rickshaws?', answer: 'Yes. EV rear axle shafts can be discussed using the required length and profile.' },
    ],
  },
  {
    id: 'switchgear-mechanism-parts', slug: 'switchgear-mechanism-parts', code: 'CAT-02', title: 'Switchgear Mechanism Parts and Assemblies',
    image: { url: '/images/cardan-shafts.jpg', alt: 'Machined switchgear mechanism parts', credit: 'J.D. Associates', creditUrl: '/images/cardan-shafts.jpg' },
    seoTitle: 'Switchgear Mechanism Parts, Levers & Cams | J.D. Associates',
    metaDescription: 'Machined levers, cams, crank arms, cam shafts and mechanism plates for switchgear and operating mechanisms, made to drawing in Faridabad.',
    h1: 'Switchgear Mechanism Parts and Assemblies',
    shortDescription: 'Machined and assembled levers, cams, shafts and mechanism plates for switchgear.',
    fullDescription: 'The operating mechanism of a switchgear unit stores and releases spring energy to open and close the circuit, so its parts need accurate holes, flat plates and wear-resistant pivots. J.D. Associates machines and assembles these parts to the customer drawing.',
    materialsNote: 'Mild and alloy steel, sheet steel and brass bushes. Finishing may include painting or black treatment.',
    drawingNote: 'Send the part or assembly drawing, finish, fit requirements and quantity.',
    relevantIndustries: ['Low and medium voltage switchgear', 'Circuit-breaker trucks', 'Electrical panels'],
    items: [
      { name: 'Black Mechanical Operating Assembly', note: 'Black finished mechanical operating assembly', specStatus: 'Drawing-based assembly', image: '/products/Black Mechanical Operating Assembly.jpeg' },
      { name: 'Industrial Camshaft and Lever Components', note: 'Camshaft and lever mechanism components', specStatus: 'Drawing-based component', image: '/products/Industrial Camshaft and Lever Components.jpeg' },
      { name: 'Industrial Electrical Cabinet Mechanism', note: 'Mechanism shown in an electrical cabinet assembly', specStatus: 'Drawing-based assembly', image: '/products/Industrial Electrical Cabinet Mechanism.jpeg' },
      { name: 'Operating Handles and Camshaft Assembly', note: 'Operating handles fitted with camshaft components', specStatus: 'Drawing-based assembly', image: '/products/Operating Handles and Camshaft Assembly.jpeg' },
      { name: 'Switchgear Linkages, Springs and Operating Components', note: 'Switchgear linkage and spring component group', specStatus: 'Drawing-based component', image: '/products/Switchgear Linkages, Springs and Operating Components.jpeg' },
    ],
    processSteps: ['Mechanism plates are cut by fibre laser or blanked on a press.', 'Hydraulic and mechanical presses pierce, blank and lightly form parts.', 'Levers, cams and crank arms are milled, drilled and turned.', 'Parts are deburred and painted or black finished as specified.', 'Bushes, bearings, springs, rivets and pins are fitted and inspected in the assembly area.'],
    whyBuy: ['Laser cutting, pressing, machining and assembly in one facility', 'Assembly fixtures for repeat builds', '350-ton hydraulic press and mechanical presses', 'ISO 9001:2015 certified'],
    faqs: [
      { question: 'Can you supply complete assemblies, not just parts?', answer: 'Yes. We have an assembly area where bushes, springs and pins can be fitted.' },
      { question: 'Do you need a sample before starting?', answer: 'A drawing is best. For repeat parts, a sample helps us match fit and finish.' },
    ],
  },
  {
    id: 'sheet-metal-components', slug: 'sheet-metal-components', code: 'CAT-03', title: 'Sheet-Metal Components',
    image: { url: '/images/custom-machined-parts.jpg', alt: 'Pressed and laser-cut sheet metal components', credit: 'J.D. Associates', creditUrl: '/images/custom-machined-parts.jpg' },
    seoTitle: 'Sheet Metal Components & Laser Cut Parts | J.D. Associates',
    metaDescription: 'Pressed and laser-cut sheet metal parts, including laminations, brackets, covers and channels, made to drawing by J.D. Associates in Faridabad.',
    h1: 'Sheet-Metal Components',
    shortDescription: 'Flat and formed sheet-metal parts produced by stamping, pressing or fibre laser cutting.',
    fullDescription: 'Flat and formed sheet-metal parts are made by blanking on a press or by fibre laser cutting. J.D. Associates offers both routes for high-volume press tools and flexible small-batch production.',
    materialsNote: 'Mild steel, galvanised and plated sheet, stainless steel, brass and aluminium sheet.',
    drawingNote: 'Send the drawing, material, thickness, finish and quantity. Tell us whether tooling or laser-only production is preferred.',
    relevantIndustries: ['Motors', 'Switchgear', 'Electrical panels', 'Appliance assemblies'],
    items: [
      { name: 'Formed Metal Brackets and Mounting Plates', note: 'Formed bracket and mounting plate components', specStatus: 'Drawing-based component', image: '/products/Formed Metal Brackets and Mounting Plates.jpeg' },
      { name: 'Precision Stamped Plates, Bushes and Metal Inserts', note: 'Stamped plates with bushes and metal inserts', specStatus: 'Drawing-based component', image: '/products/Precision Stamped Plates, Bushes and Metal Inserts.jpeg' },
      { name: 'Slotted Rotor Discs and Electrical Stamping Parts', note: 'Slotted discs and stamped electrical components', specStatus: 'Drawing-based component', image: '/products/Slotted Rotor Discs  Electrical Stamping Parts.jpeg' },
      { name: 'Slotted Rotor Plates and Laminated Metal Components', note: 'Slotted rotor plates and laminated metal components', specStatus: 'Drawing-based component', image: '/products/Slotted Rotor Plates and Laminated Metal Components.jpeg' },
      { name: 'Zinc-Plated Metal Mounting Brackets', note: 'Zinc-plated formed mounting brackets', specStatus: 'Drawing-based component', image: '/products/Zinc-Plated Metal Mounting Brackets.jpeg' },
      { name: 'Precision Metal Plates with Hardware', note: 'Precision metal plates with fitted hardware', specStatus: 'Drawing-based component', image: '/products/Precision Metal Plates with Hardware.jpeg' },
    ],
    processSteps: ['Sheet or strip is selected by material and thickness.', 'Press tools blank and pierce high-volume parts.', 'Fibre laser cutting produces profiles directly from the drawing for small batches and changes.', 'Bending and light forming are done on mechanical and hydraulic presses.', 'Edges are deburred and parts are plated, painted or left plain.'],
    whyBuy: ['Press shop and laser cutting under one roof', 'Tool or no-tool options to suit your volume', 'Profile and dimensional inspection', 'ISO 9001:2015 certified'],
    faqs: [
      { question: 'What is the maximum sheet thickness you can cut?', answer: 'This depends on material type and laser capability. Send the material and thickness for confirmation.' },
      { question: 'Can you make a press tool for my part?', answer: 'Press tooling requirements need to be reviewed. Jigs, fixtures and gauges can also be discussed.' },
    ],
  },
  {
    id: 'aluminium-flanges-housings-hubs', slug: 'aluminium-flanges-housings-hubs', code: 'CAT-01', title: 'Aluminium Machined Flanges, Housings and Hubs',
    image: { url: '/images/axle-shafts.jpg', alt: 'Aluminium machined flanges, housings and hubs', credit: 'J.D. Associates', creditUrl: '/images/axle-shafts.jpg' },
    seoTitle: 'Aluminium Machined Flanges, Housings & Hubs | J.D. Associates',
    metaDescription: 'CNC machined aluminium flanges, housings, connector blocks and hubs made to drawing by J.D. Associates in Faridabad, Haryana.',
    h1: 'Aluminium Machined Flanges, Housings and Hubs',
    shortDescription: 'Lightweight CNC-machined aluminium castings, housings, flanges and hubs.',
    fullDescription: 'Aluminium is light, machines cleanly and resists corrosion, which makes it a good choice for housings, flanges and hubs. J.D. Associates machines these parts from cast blanks, bar or plate to your drawing.',
    materialsNote: 'Aluminium bar, plate and castings selected or supplied according to the job.',
    drawingNote: 'Send the alloy, drawing, casting source, tolerances and coating requirement.',
    relevantIndustries: ['Electrical equipment', 'Motors and pumps', 'Cooling and air-handling assemblies', 'Automotive subassemblies'],
    items: [
      { name: 'Aluminium Machined Flanges and Hubs', note: 'Machined aluminium flange and hub components', specStatus: 'Drawing-based component', image: '/products/Aluminium Machined Flanges and Hubs.jpeg' },
      { name: 'Cast Metal Flange Housing', note: 'Cast flange housing shown after machining', specStatus: 'Drawing-based component', image: '/products/Cast Metal Flange Housing.jpeg' },
      { name: 'Machined Metal Flange with Sealing Ring', note: 'Machined flange and sealing ring component', specStatus: 'Drawing-based component', image: '/products/Machined Metal Flange with Sealing Ring.jpeg' },
      { name: 'Twin-Port Machined Flange', note: 'Machined twin-port flange component', specStatus: 'Drawing-based component', image: '/products/Twin-Port Machined Flange.jpeg' },
      { name: 'Industrial Metal Mounting Component', note: 'Machined metal mounting component', specStatus: 'Drawing-based component', image: '/products/Industrial Metal Mounting Component.jpeg' },
    ],
    processSteps: ['Cast blanks are inspected or bar and plate are cut to size.', 'Outer diameters, bores, faces and spigots are turned on CNC lathes.', 'VMC machines mill lug faces, mounting pads and port faces and drill holes to position.', 'Threads are tapped, edges deburred and surfaces cleaned.', 'Bore size, flatness and hole position are checked before dispatch.'],
    whyBuy: ['Four VMC machines for hole patterns and complex faces', 'Turning and milling under one roof', 'Machining to supplied castings or drawings', 'ISO 9001:2015 certified'],
    faqs: [
      { question: 'Can you machine castings that I supply?', answer: 'Yes. Customer-supplied castings can be machined to a provided drawing.' },
      { question: 'What size of part can your VMC machines take?', answer: 'The listed VMC working range is 350 x 450 x 500 mm. Confirm the final requirement before machining.' },
    ],
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    code: '01',
    title: 'Quality-Focused Manufacturing',
    description:
      'Quality checks support components across the manufacturing process.',
  },
  {
    code: '02',
    title: 'Advanced Machinery',
    description:
      'CNC turning, VMC, Traub, grinding and specialised production equipment.',
  },
  {
    code: '03',
    title: 'Skilled Professionals',
    description:
      'Engineers and experienced manufacturing personnel support production requirements.',
  },
  {
    code: '04',
    title: 'Precision Inspection',
    description:
      'Dedicated metrology and inspection facilities support manufacturing quality.',
  },
  {
    code: '05',
    title: 'Customer-Specific Manufacturing',
    description:
      'Components can be manufactured according to customer drawings and specifications.',
  },
  {
    code: '06',
    title: 'Continuous Improvement',
    description:
      'Workforce development, training, innovation and quality enhancement guide ongoing improvement.',
  },
];

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    id: 'two-wheeler-oems',
    code: 'IND-01',
    title: 'Two-Wheeler OEMs',
    verificationStatus: 'confirmed',
    verificationLabel: 'Confirmed OEM Sector',
    description:
      'Supporting mobility and automotive assemblies with drawing-based turned components, shafts, bushes and machined aluminium parts.',
    componentCategories: [
      { label: 'Precision Turned Components', categoryId: 'precision-turned-components' },
      { label: 'Shafts and Bushes', categoryId: 'shafts-clevis-pins-bushes' },
      { label: 'Electrical Components', categoryId: 'copper-brass-aluminium-electrical-components' },
      { label: 'Aluminium Machined Parts', categoryId: 'aluminium-flanges-housings-hubs' },
    ],
  },
  {
    id: 'three-wheeler-ev-oems',
    code: 'IND-02',
    title: 'Three-Wheeler and E-Rickshaw OEMs',
    verificationStatus: 'confirmed',
    verificationLabel: 'Confirmed OEM Sector',
    description:
      'Supporting e-rickshaw and three-wheeler applications with precision shafts, bushings, operating pins and custom machined components.',
    componentCategories: [
      { label: 'Shafts and Bushes', categoryId: 'shafts-clevis-pins-bushes' },
      { label: 'Precision Turned Components', categoryId: 'precision-turned-components' },
      { label: 'Switchgear Mechanism Parts', categoryId: 'switchgear-mechanism-parts' },
    ],
  },
  {
    id: 'four-wheeler-oems',
    code: 'IND-03',
    title: 'Four-Wheeler OEMs and Suppliers',
    verificationStatus: 'confirmed',
    verificationLabel: 'Confirmed OEM Sector',
    description:
      'Supporting automotive assemblies with precision shafts, turned components, sheet-metal parts and aluminium machined housings and hubs.',
    componentCategories: [
      { label: 'Aluminium Machined Parts', categoryId: 'aluminium-flanges-housings-hubs' },
      { label: 'Shafts and Bushes', categoryId: 'shafts-clevis-pins-bushes' },
      { label: 'Precision Turned Components', categoryId: 'precision-turned-components' },
      { label: 'Sheet-Metal Components', categoryId: 'sheet-metal-components' },
    ],
  },
  {
    id: 'electrical-switchgear',
    code: 'IND-04',
    title: 'Electrical and Switchgear Equipment',
    verificationStatus: 'pending_verification',
    verificationLabel: 'Application scope subject to client verification',
    description:
      'Precision-machined Brass, Copper, Aluminium, and Stainless Steel components and custom fixtures tailored to electrical and switchgear equipment drawings.',
    componentCategories: [
      { label: 'Switchgear Mechanism Parts', categoryId: 'switchgear-mechanism-parts' },
      { label: 'Copper, Brass and Aluminium Parts', categoryId: 'copper-brass-aluminium-electrical-components' },
      { label: 'Sheet-Metal Components', categoryId: 'sheet-metal-components' },
    ],
  },
  {
    id: 'general-engineering',
    code: 'IND-05',
    title: 'General Engineering and Industrial Machinery',
    verificationStatus: 'pending_verification',
    verificationLabel: 'Application scope subject to client verification',
    description:
      'Drawing-led turned components, shafts, bushes, sheet-metal parts and machined assemblies supporting industrial machinery and engineering applications.',
    componentCategories: [
      { label: 'Precision Turned Components', categoryId: 'precision-turned-components' },
      { label: 'Shafts and Bushes', categoryId: 'shafts-clevis-pins-bushes' },
      { label: 'Sheet-Metal Components', categoryId: 'sheet-metal-components' },
    ],
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: 'What types of precision components does JD Associates manufacture?',
    answer:
      'JD Associates manufactures precision turned components, copper and aluminium electrical parts, shafts and bushes, switchgear mechanism assemblies, sheet-metal parts and aluminium machined components.',
  },
  {
    question: 'Does JD Associates manufacture components according to customer drawings?',
    answer:
      'Yes. Components are manufactured according to customer drawings and specifications, subject to drawing review and feasibility confirmation.',
  },
  {
    question: 'What CNC and VMC machining facilities are available?',
    answer:
      'The manufacturing setup includes 11 CNC turning machines and 4 VMC machines, along with Traub, production lathe, drilling, grinding, laser and welding equipment.',
  },
  {
    question: 'What quality inspection equipment is available?',
    answer:
      'The company profile lists a digital profile projector, surface roughness tester, hardness tester and dedicated metrology support for precision inspection.',
  },
  {
    question: 'Does JD Associates support custom manufacturing requirements?',
    answer:
      'Yes. Custom CNC and VMC machined parts, jig fixtures and receiving gauges can be developed from customer technical drawings.',
  },
  {
    question: 'What types of mechanical assemblies does the company manufacture?',
    answer:
      'The listed assembly products include CDV3 Assembly, Bellow Assembly and CDV3 Truck Assembly.',
  },
  {
    question: 'How can customers submit technical drawings for quotation?',
    answer:
      'Use the Contact Us or Request a Quote page to provide component details and attach a PDF, CAD or image drawing. The supported upload limit is 5 MB.',
  },
  {
    question: 'What manufacturing and quality certifications does JD Associates hold?',
    answer:
      'The company profile identifies ISO 9001:2015 certification. Certification documents should be verified through the official company representative before publication or tender use.',
  },
];

export const ABOUT_STRENGTHS = [
  {
    code: '01',
    title: 'Experienced R&D Department',
    description:
      'Dedicated engineering support for interpreting customer drawings, machining sequences, and fixture design.',
  },
  {
    code: '02',
    title: 'Hi-Tech Infrastructure',
    description:
      'Production floor powered by Fanuc, LMW, Ace, and Jyoti CNC and VMC machining equipment.',
  },
  {
    code: '03',
    title: 'Large Product Line',
    description:
      'Comprehensive portfolio spanning precision turned components, electrical parts, shafts, switchgear mechanisms, sheet-metal components and aluminium machined parts.',
  },
  {
    code: '04',
    title: 'Total Quality Management',
    description:
      'Disciplined in-process verification and receiving gauge fabrication oriented toward consistent part accuracy.',
  },
  {
    code: '05',
    title: 'Wide Distribution Network',
    description:
      'Structured supply coordination serving automotive OEMs and engineering buyers across industrial hubs.',
  },
  {
    code: '06',
    title: 'Skilled Professionals',
    description:
      'Skilled machinists, engineers and operational personnel support manufacturing requirements.',
  },
];
