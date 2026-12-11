export interface ServiceCard {
  id: string;
  title: string;
  shortDesc: string;
  icon: 'layers' | 'lightbulb' | 'truck';
  highlights: string[];
}

export interface CapabilityItem {
  name: string;
  category: 'Signage' | 'Printing' | 'Fabrication & Events';
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: '3d-led' | 'lightboxes' | 'vehicle-wraps' | 'interior';
  categoryLabel: string;
  location: string;
  specs: string;
  image: string;
  featured?: boolean;
}

export const businessInfo = {
  name: 'Disenyos Advertising Services',
  shortName: 'Disenyos',
  subName: 'ADVERTISING & SERVICES',
  tagline: 'Your Signage Partner.',
  motto: 'From Idea to Impact',
  workflowTagline: 'Design • Print • Fabricate • Install',
  creativeTagline: 'Your Ideas. Our Creativity. Quality Results.',
  phoneDisplay: '+63 898 200 7271',
  phoneAlt: '098-200-7271',
  phoneHref: 'tel:+638982007271',
  email: 'disenyosadvertising@gmail.com',
  emailHref: 'mailto:disenyosadvertising@gmail.com',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100063655675509',
  messengerUrl: 'https://www.facebook.com/messages/t/100063655675509/',
  featuredReelUrl: 'https://www.facebook.com/reel/2490351861442217/',
  location: 'South Caloocan, Metro Manila',
  serviceArea: 'Nationwide Service (Metro Manila & Provinces)',
  followers: '5.9K+',
  registration: 'BIR Registered Business',
  relatedBrand: 'Disenyos Events & Creative',
};

export const heroCapabilities = [
  { label: 'Computerized Design', sub: 'Precision 3D Layouts' },
  { label: 'Laser Cutting', sub: 'Acrylic & Metal CNC' },
  { label: 'Fabrication', sub: 'In-House Workshop' },
  { label: 'Installation', sub: 'Trained Field Crew' },
  { label: 'Nationwide Service', sub: 'Metro Manila & Beyond' },
];

export const primaryServices: ServiceCard[] = [
  {
    id: 'acrylic-stainless-led',
    title: 'Acrylic, Stainless & LED Signage',
    shortDesc:
      'High-impact 3D built-up channel letters, halo-lit mirror stainless steel, neon LED, and illuminated storefront branding engineered to shine day and night.',
    icon: 'lightbulb',
    highlights: ['3D Built-Up & Backlit Acrylic', 'Mirror Gold & Silver Stainless', 'LED Channel Letters & Logos'],
  },
  {
    id: 'panaflex-lightboxes-acp',
    title: 'Panaflex, ACP & Lightboxes',
    shortDesc:
      'Weatherproof commercial lightboxes, fabric & Duratrans displays, aluminum composite panel cladding, and public transit wayfinding built for lasting visibility.',
    icon: 'layers',
    highlights: ['Panaflex & Fabric Lightboxes', 'Duratrans & Blade Signs', 'ACP Cladding & Transit Signage'],
  },
  {
    id: 'vehicle-wraps-printing',
    title: 'Vehicle Wraps & Large-Format Print',
    shortDesc:
      'Turn commercial fleets into moving billboards alongside fade-resistant UV & eco-solvent printing on tarpaulin, Sintra board, acrylic, and die-cut stickers.',
    icon: 'truck',
    highlights: ['Car, Van & Box Truck Wraps', 'UV & Eco-Solvent Printing', 'Tarpaulin, Sintra & Stickers'],
  },
];

export const allCapabilities: CapabilityItem[] = [
  { name: 'Acrylic Signage', category: 'Signage', detail: '3D built-up, halo-lit, laser-cut lettering & table-top standees' },
  { name: 'Stainless Signage', category: 'Signage', detail: 'Mirror gold, brushed silver & warm backlit custom metal logos' },
  { name: 'Panaflex Signage', category: 'Signage', detail: 'Heavy-duty illuminated storefront fascia & outdoor pylon signs' },
  { name: 'ACP Signage & Cladding', category: 'Signage', detail: 'Architectural aluminum composite fascia panels & framing' },
  { name: 'Duratrans & Fabric Lightboxes', category: 'Signage', detail: 'Ultra-crisp backlit menu boards, mall lightboxes & displays' },
  { name: 'LED & Transit Wayfinding', category: 'Signage', detail: 'High-visibility double-sided station & commercial lightboxes' },
  { name: 'UV & Eco-Solvent Printing', category: 'Printing', detail: 'Direct UV print on acrylic & Sintra with outdoor durability' },
  { name: 'Tarpaulin & Sintra Printing', category: 'Printing', detail: 'Vibrant banners, wall boards, standees & retail promos' },
  { name: 'Die-Cut Sticker Printing', category: 'Printing', detail: 'Custom vinyl decals, window frosting & product labels' },
  { name: 'Vehicle Wrap & Graphics', category: 'Printing', detail: 'Full or partial wraps for cars, vans & commercial box trucks' },
  { name: 'Laser Cutting & Fabrication', category: 'Fabrication & Events', detail: 'Precision cutting, welding & custom exhibition pedestals' },
  { name: 'PVC ID, QR Stands & Booth Rentals', category: 'Fabrication & Events', detail: 'Corporate IDs, acrylic QR stands & Magazine/Photobooth rentals' },
];

export const projects: ProjectItem[] = [
  {
    id: 'rsystem-facade',
    title: '3D Metallic Signage & Service Icon Lightboxes',
    client: 'R. System Automobile Service Center',
    category: '3d-led',
    categoryLabel: '3D & LED Signage',
    location: 'Metro Manila',
    specs: '3D gold & silver acrylic/stainless built-up lettering paired with 7 warm-white backlit automotive service icon lightboxes.',
    image: '/images/projects/rsystem-facade.jpg',
    featured: true,
  },
  {
    id: 'guadalupe-station',
    title: 'EDSA Carousel Transit Station Lightbox',
    client: 'Guadalupe Station (MMDA / DOTr)',
    category: 'lightboxes',
    categoryLabel: 'Lightboxes & Transit',
    location: 'EDSA Guadalupe, Makati',
    specs: 'Full fabrication and night installation of double-sided pill-shaped illuminated transit station signage with official agency seals.',
    image: '/images/projects/guadalupe-station-wide.jpg',
    featured: true,
  },
  {
    id: 'casa-de-lucas',
    title: 'Halo-Lit Mirror Stainless Script Sign',
    client: 'Casa de Lucas',
    category: '3d-led',
    categoryLabel: '3D & LED Signage',
    location: 'Metro Manila',
    specs: 'Precision-cut mirror stainless steel script lettering with warm indirect LED halo illumination for an architectural lobby.',
    image: '/images/projects/casa-de-lucas.jpg',
    featured: true,
  },
  {
    id: 'typica-coffee',
    title: 'Backlit 3D Matte Black Storefront Sign',
    client: 'Typica Coffee',
    category: '3d-led',
    categoryLabel: '3D & LED Signage',
    location: '2380 Juan Luna St., Manila',
    specs: 'Bold halo-lit matte black 3D acrylic channel letters mounted on white commercial fascia for high nighttime street visibility.',
    image: '/images/projects/typica-coffee.jpg',
    featured: true,
  },
  {
    id: 'essence-derm',
    title: 'Circular Gold Mirror Reception Signage',
    client: 'Essence Derm Aesthetic Center',
    category: 'interior',
    categoryLabel: 'Interior & Display',
    location: 'Premier — Angeles, Pampanga',
    specs: 'Custom circular frosted acrylic reception centerpiece with mirror gold stainless trim, raised lettering, and warm LED backlighting.',
    image: '/images/projects/essence-derm.jpg',
    featured: true,
  },
  {
    id: 'smartdent-trading',
    title: 'LED-Cove Corporate Reception Feature Wall',
    client: 'Smartdent Trading',
    category: 'interior',
    categoryLabel: 'Interior & Display',
    location: 'Metro Manila',
    specs: 'Illuminated 3D green & charcoal acrylic corporate logo plus full-color partner brand wall graphics inside a warm cove-lit recess.',
    image: '/images/projects/smartdent-trading.jpg',
    featured: true,
  },
  {
    id: 'kubo-sa-bayan',
    title: 'Built-Up Illuminated Acrylic Wall Signage',
    client: 'Kubo sa Bayan II',
    category: '3d-led',
    categoryLabel: '3D & LED Signage',
    location: 'San Jose Del Monte, Bulacan',
    specs: 'Custom 3D built-up illuminated acrylic logo and contour LED strip mounted cleanly over natural stone masonry.',
    image: '/images/projects/kubo-sa-bayan.jpg',
  },
  {
    id: 'nami-truck-side',
    title: 'Commercial Box Truck Full Side Wrap',
    client: 'Nami Art Gallery (MANILART)',
    category: 'vehicle-wraps',
    categoryLabel: 'Vehicle Wraps',
    location: 'SMX Aura / Metro Manila',
    specs: 'High-resolution large-format printed commercial vehicle wrap transforming a closed van into a vibrant rolling gallery campaign.',
    image: '/images/projects/nami-truck-side.jpg',
  },
  {
    id: 'nosh-standee',
    title: 'Oval Gold Mirror & Acrylic Table Standee',
    client: 'NOSH Catering',
    category: 'interior',
    categoryLabel: 'Interior & Display',
    location: 'Metro Manila',
    specs: 'Bespoke emerald-green textured oval display with laser-cut mirror gold acrylic lettering and brushed metallic pedestal base.',
    image: '/images/projects/nosh-standee.jpg',
  },
  {
    id: 'cafe-wall-acrylic',
    title: 'Laser-Cut 3D Matte Black Cafe Wall Text',
    client: 'Specialty Coffee Interior',
    category: 'interior',
    categoryLabel: 'Interior & Display',
    location: 'Metro Manila',
    specs: 'Clean laser-cut 3D matte black acrylic typography installed with precision spacing over a curved minimalist accent wall.',
    image: '/images/projects/cafe-wall-acrylic.jpg',
  },
  {
    id: 'nami-lightbox',
    title: 'Custom Rounded-Square Blade Lightbox',
    client: 'Nami Art Gallery Est. 2020',
    category: 'lightboxes',
    categoryLabel: 'Lightboxes & Transit',
    location: 'In-House Fabrication',
    specs: 'Workshop-fabricated rounded-square black and metallic gold acrylic double-sided illuminated lightbox sign.',
    image: '/images/projects/nami-lightbox.jpg',
  },
  {
    id: 'viomi-pedestal',
    title: 'Illuminated Acrylic LED Trade-Show Pedestal',
    client: 'VIOMI / Zone 3 Minerals',
    category: 'lightboxes',
    categoryLabel: 'Lightboxes & Transit',
    location: 'Exhibition Display',
    specs: 'Custom-fabricated matte black exhibition plinth with clear acrylic showcase collar and integrated LED edge lighting.',
    image: '/images/projects/viomi-pedestal.jpg',
  },
];

export const processMetrics = [
  { label: 'Computerized Design & 3D Mockup Accuracy', percent: 100, tag: 'In-House CAD' },
  { label: 'Laser Cutting & Weatherproof Fabrication', percent: 98, tag: 'Workshop Built' },
  { label: 'UV & Eco-Solvent Color Durability', percent: 96, tag: 'Fade Resistant' },
  { label: 'Nationwide Delivery & Field Installation', percent: 100, tag: 'PH Coverage' },
];

export const workflowSteps = [
  { num: '01', title: 'Design', desc: 'Site measurements, logo scaling, and realistic signage layout approvals.' },
  { num: '02', title: 'Print', desc: 'Crisp UV & eco-solvent output on acrylic, Sintra, tarpaulin, or wrap vinyl.' },
  { num: '03', title: 'Fabricate', desc: 'Laser cutting, 3D channel bending, LED wiring, and strict illumination testing.' },
  { num: '04', title: 'Install', desc: 'Safe scaffolding, clean mounting, and nationwide hand-over by our crew.' },
];

export const verifiedClients = [
  'Guadalupe EDSA Carousel Station',
  'R. System Automobile Service Center',
  'Smartdent Trading',
  'Typica Coffee Manila',
  'Essence Derm Aesthetic Center',
  'Nami Art Gallery / MANILART',
  'Casa de Lucas',
  'Kubo sa Bayan II',
  'NOSH Catering',
  'VIOMI / Zone 3 Minerals',
];
