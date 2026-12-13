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

export type ProjectCategoryKey = '3d-led' | 'lightboxes' | 'interior' | 'displays' | 'vehicle-wraps';

export interface ProjectCategory {
  key: ProjectCategoryKey;
  slug: string;
  label: string;
  headline: string;
  intro: string;
  image: string;
  serviceSlug: string;
}

/* Project categories: one page each at /projects/<slug>/ (headline + intro written for the demo). */
export const projectCategories: ProjectCategory[] = [
  {
    key: '3d-led',
    slug: '3d-led-signage',
    label: '3D & LED Signage',
    headline: 'Built-up letters that own the street.',
    intro: 'Storefront and facade signs in 3D acrylic and stainless steel, lit from behind or within.',
    image: '/images/projects/typica-coffee.jpg',
    serviceSlug: 'acrylic-stainless-steel-signage',
  },
  {
    key: 'lightboxes',
    slug: 'lightboxes-transit',
    label: 'Lightboxes & Transit',
    headline: 'Signs that glow from dusk to dawn.',
    intro: 'Lightboxes for shops, service centres and the EDSA Carousel, fabricated in our shop and installed at night.',
    image: '/images/projects/guadalupe-station-wide.jpg',
    serviceSlug: 'lightboxes-illuminated-signage',
  },
  {
    key: 'interior',
    slug: 'interior-reception',
    label: 'Interior & Reception',
    headline: 'First impressions, right at the front desk.',
    intro: 'Reception logos, feature walls and wall lettering for clinics, offices and cafes.',
    image: '/images/projects/essence-derm.jpg',
    serviceSlug: 'acrylic-stainless-steel-signage',
  },
  {
    key: 'displays',
    slug: 'displays-events',
    label: 'Displays & Events',
    headline: 'Pieces made to be looked at up close.',
    intro: 'Trade-show pedestals, table standees and event displays, laser-cut and finished by hand.',
    image: '/images/projects/viomi-pedestal.jpg',
    serviceSlug: 'event-backdrops-promotional-displays',
  },
  {
    key: 'vehicle-wraps',
    slug: 'vehicle-wraps',
    label: 'Vehicle Wraps',
    headline: 'Your brand, on the move.',
    intro: 'Large-format printed wraps that turn vans and box trucks into rolling billboards.',
    image: '/images/projects/nami-truck-side.jpg',
    serviceSlug: 'digital-large-format-printing',
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  category: ProjectCategoryKey;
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
  location: 'Reparo Rd. Caloocan',
  established: '2015',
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
    categoryLabel: 'Interior & Reception',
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
    categoryLabel: 'Interior & Reception',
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
    id: 'rsystem-icons',
    title: 'Backlit Automotive Service Icon Lightboxes',
    client: 'R. System Automobile Service Center',
    category: 'lightboxes',
    categoryLabel: 'Lightboxes & Transit',
    location: 'Metro Manila',
    specs: 'A row of square black lightboxes with orange-outlined, warm-lit service icons wrapping the corner of the shop front.',
    image: '/images/projects/rsystem-icons.jpg',
  },
  {
    id: 'guadalupe-install',
    title: 'Night Installation of Station Signage',
    client: 'Guadalupe Station (MMDA / DOTr)',
    category: 'lightboxes',
    categoryLabel: 'Lightboxes & Transit',
    location: 'EDSA Guadalupe, Makati',
    specs: 'Our crew mounting the pill-shaped station lightbox from scaffolding during a night shift, with the road cordoned off.',
    image: '/images/projects/guadalupe-station-install.jpg',
  },
  {
    id: 'nami-truck-rear',
    title: 'Box Truck Rear Door Wrap',
    client: 'Nami Art Gallery (MANILART)',
    category: 'vehicle-wraps',
    categoryLabel: 'Vehicle Wraps',
    location: 'Metro Manila',
    specs: 'Black rear-door wrap with gold metallic logo, QR code, branch addresses and required LTFRB markings.',
    image: '/images/projects/nami-truck-rear.jpg',
  },
  {
    id: 'nosh-standee',
    title: 'Oval Gold Mirror & Acrylic Table Standee',
    client: 'NOSH Catering',
    category: 'displays',
    categoryLabel: 'Displays & Events',
    location: 'Metro Manila',
    specs: 'Bespoke emerald-green textured oval display with laser-cut mirror gold acrylic lettering and brushed metallic pedestal base.',
    image: '/images/projects/nosh-standee.jpg',
  },
  {
    id: 'cafe-wall-acrylic',
    title: 'Laser-Cut 3D Matte Black Cafe Wall Text',
    client: 'Specialty Coffee Interior',
    category: 'interior',
    categoryLabel: 'Interior & Reception',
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
    category: 'displays',
    categoryLabel: 'Displays & Events',
    location: 'Exhibition Display',
    specs: 'Custom-fabricated matte black exhibition plinth with clear acrylic showcase collar and integrated LED edge lighting.',
    image: '/images/projects/viomi-pedestal.jpg',
  },
  {
    id: 'nami-sunflower-van',
    title: 'Painted-Field Art Van Wrap',
    client: 'Nami Art Gallery',
    category: 'vehicle-wraps',
    categoryLabel: 'Vehicle Wraps',
    location: 'Metro Manila',
    specs: 'Full-body wrap printed from a painted flower-field artwork, with the gallery name in a black band along the base. Printed, laminated and installed in-house.',
    image: '/images/gallery/vehicle-wraps/nami-sunflower-van.jpg',
  },
];

export interface GalleryPhoto {
  src: string;
  alt: string;
  category: ProjectCategoryKey;
  services: string[];
  width: number;
  height: number;
}

/* Real job photos from the Disenyos Facebook page, sorted by project category and tagged with the service pages they show on. */
export const galleryPhotos: GalleryPhoto[] = [
  { src: '/images/gallery/3d-led-signage/casa-de-lucas-lit.jpg', alt: "Halo-lit mirror stainless Casa de Lucas script on a white lobby wall", category: '3d-led', services: ['acrylic-stainless-steel-signage'], width: 1600, height: 1200 },
  { src: '/images/gallery/3d-led-signage/casa-de-lucas-closeup.jpg', alt: "Close-up of the mirror stainless Casa de Lucas lettering and its warm halo", category: '3d-led', services: ['acrylic-stainless-steel-signage', 'laser-cutting-custom-fabrication'], width: 1600, height: 1200 },
  { src: '/images/gallery/3d-led-signage/casa-de-lucas-wall.jpg', alt: "Casa de Lucas lobby sign with planters on either side", category: '3d-led', services: ['acrylic-stainless-steel-signage'], width: 1600, height: 1200 },
  { src: '/images/gallery/3d-led-signage/rsystem-facade-night.jpg', alt: "R. System Automotive Service Center facade lit at night", category: '3d-led', services: ['acrylic-stainless-steel-signage', 'lightboxes-illuminated-signage'], width: 1086, height: 1448 },
  { src: '/images/gallery/3d-led-signage/rsystem-letters-day.jpg', alt: "R. System 3D metallic letters on the black fascia by day", category: '3d-led', services: ['acrylic-stainless-steel-signage'], width: 1600, height: 1200 },
  { src: '/images/gallery/3d-led-signage/rsystem-install-scaffold.jpg', alt: "Crew on scaffolding mounting the R. System sign", category: '3d-led', services: ['design-production-installation'], width: 1600, height: 1200 },
  { src: '/images/gallery/3d-led-signage/rsystem-install-fascia.jpg', alt: "Installers fixing the Automotive Service Center letters on the fascia", category: '3d-led', services: ['design-production-installation'], width: 1600, height: 1200 },
  { src: '/images/gallery/3d-led-signage/kubo-sa-bayan-lit.jpg', alt: "Kubo sa Bayan II illuminated logo on a natural stone wall", category: '3d-led', services: ['acrylic-stainless-steel-signage', 'lightboxes-illuminated-signage'], width: 1086, height: 1448 },
  { src: '/images/gallery/3d-led-signage/kubo-sa-bayan-dining.jpg', alt: "Kubo sa Bayan II sign above the restaurant dining area", category: '3d-led', services: ['acrylic-stainless-steel-signage'], width: 1200, height: 1600 },
  { src: '/images/gallery/3d-led-signage/kubo-sa-bayan-night.jpg', alt: "Kubo sa Bayan II sign glowing on the stone facade at night", category: '3d-led', services: ['lightboxes-illuminated-signage'], width: 1200, height: 1600 },
  { src: '/images/gallery/3d-led-signage/kubo-sa-bayan-night-install.jpg', alt: "Installer on scaffolding wiring the Kubo sa Bayan sign at night", category: '3d-led', services: ['design-production-installation'], width: 1200, height: 1600 },
  { src: '/images/gallery/3d-led-signage/kubo-sa-bayan-install.jpg', alt: "Two installers fitting the Kubo sa Bayan letters on stone", category: '3d-led', services: ['design-production-installation'], width: 1600, height: 900 },
  { src: '/images/gallery/3d-led-signage/kubo-sa-bayan-day-install.jpg', alt: "Installer on a ladder placing the Kubo sa Bayan sign", category: '3d-led', services: ['design-production-installation'], width: 1600, height: 900 },
  { src: '/images/gallery/3d-led-signage/kubo-sa-bayan-scaffold.jpg', alt: "Crew on scaffolding during the Kubo sa Bayan facade install", category: '3d-led', services: ['design-production-installation'], width: 1600, height: 900 },
  { src: '/images/gallery/lightboxes-transit/guadalupe-station-day.jpg', alt: "Guadalupe EDSA Carousel station lightbox seen from the road", category: 'lightboxes', services: ['lightboxes-illuminated-signage'], width: 1600, height: 1200 },
  { src: '/images/gallery/lightboxes-transit/guadalupe-station-night.jpg', alt: "Guadalupe station lightbox lit at night over the platform entrance", category: 'lightboxes', services: ['lightboxes-illuminated-signage'], width: 1200, height: 1600 },
  { src: '/images/gallery/lightboxes-transit/guadalupe-loading-zone.jpg', alt: "Loading Zone Southbound wayfinding lightbox at Guadalupe station", category: 'lightboxes', services: ['lightboxes-illuminated-signage'], width: 1200, height: 1600 },
  { src: '/images/gallery/lightboxes-transit/guadalupe-night-install.jpg', alt: "Crew on a scaffold installing the Guadalupe station sign at night", category: 'lightboxes', services: ['design-production-installation'], width: 1200, height: 1600 },
  { src: '/images/gallery/lightboxes-transit/guadalupe-mounting.jpg', alt: "Installers mounting the pill-shaped Guadalupe lightbox", category: 'lightboxes', services: ['design-production-installation'], width: 1200, height: 1600 },
  { src: '/images/gallery/lightboxes-transit/rsystem-icons-night.jpg', alt: "Row of backlit service icon lightboxes on the R. System facade at night", category: 'lightboxes', services: ['lightboxes-illuminated-signage'], width: 1600, height: 1200 },
  { src: '/images/gallery/lightboxes-transit/rsystem-icons-corner.jpg', alt: "R. System icon lightboxes wrapping the corner of the building", category: 'lightboxes', services: ['lightboxes-illuminated-signage'], width: 1600, height: 1200 },
  { src: '/images/gallery/lightboxes-transit/rsystem-icons-front.jpg', alt: "R. System icon lightboxes above the glass shop front", category: 'lightboxes', services: ['lightboxes-illuminated-signage'], width: 1600, height: 1200 },
  { src: '/images/gallery/interior-reception/cafe-another-cup-wall.jpg', alt: "3D lettering reading “let’s have another cup.” on a curved cafe wall", category: 'interior', services: ['acrylic-stainless-steel-signage', 'laser-cutting-custom-fabrication'], width: 1086, height: 1448 },
  { src: '/images/gallery/displays-events/viomi-booth-backdrop.jpg', alt: "VIOMI Zone 3 Minerals booth with printed backdrop and black pedestals", category: 'displays', services: ['event-backdrops-promotional-displays', 'uv-sticker-printing'], width: 1200, height: 1600 },
  { src: '/images/gallery/displays-events/viomi-booth-wide.jpg', alt: "VIOMI exhibit wall with blue-lit pedestals and mineral displays", category: 'displays', services: ['event-backdrops-promotional-displays'], width: 1080, height: 565 },
  { src: '/images/gallery/displays-events/viomi-pedestal-magnesium.jpg', alt: "Magnesium pedestal with acrylic label and fabricated mineral", category: 'displays', services: ['event-backdrops-promotional-displays'], width: 1200, height: 1600 },
  { src: '/images/gallery/displays-events/viomi-pedestal-calcium.jpg', alt: "Calcium pedestal in front of the mountain-lake backdrop", category: 'displays', services: ['event-backdrops-promotional-displays'], width: 1200, height: 1600 },
  { src: '/images/gallery/displays-events/viomi-pedestal-potassium.jpg', alt: "Potassium pedestal with its fabricated mineral sample", category: 'displays', services: ['event-backdrops-promotional-displays'], width: 1200, height: 1600 },
  { src: '/images/gallery/displays-events/viomi-pedestal-strontium.jpg', alt: "Strontium and Metasilicate pedestals with acrylic name plates", category: 'displays', services: ['event-backdrops-promotional-displays'], width: 1200, height: 1600 },
  { src: '/images/gallery/displays-events/viomi-rock-foam-core.jpg', alt: "Carved foam core for a display mineral, before painting", category: 'displays', services: ['laser-cutting-custom-fabrication'], width: 1200, height: 1600 },
  { src: '/images/gallery/displays-events/viomi-rock-crystals.jpg', alt: "Foam mineral base with resin crystals being added", category: 'displays', services: ['laser-cutting-custom-fabrication'], width: 1200, height: 1600 },
  { src: '/images/gallery/displays-events/viomi-rock-strontium.jpg', alt: "Finished black strontium display rock in the workshop", category: 'displays', services: ['laser-cutting-custom-fabrication'], width: 1200, height: 1600 },
  { src: '/images/gallery/displays-events/viomi-rock-calcium.jpg', alt: "Finished calcium display rock painted in sandstone tones", category: 'displays', services: ['laser-cutting-custom-fabrication'], width: 1200, height: 1600 },
  { src: '/images/gallery/displays-events/viomi-label-potassium.jpg', alt: "Laser-cut black acrylic Potassium label held in the workshop", category: 'displays', services: ['laser-cutting-custom-fabrication', 'uv-sticker-printing'], width: 1200, height: 1600 },
  { src: '/images/gallery/displays-events/viomi-label-potassium-flat.jpg', alt: "Printed acrylic name plate for the Potassium pedestal", category: 'displays', services: ['uv-sticker-printing'], width: 1200, height: 1600 },
  { src: '/images/gallery/displays-events/nosh-standee-front.jpg', alt: "NOSH Catering oval table standee with mirror gold letters", category: 'displays', services: ['event-backdrops-promotional-displays', 'acrylic-stainless-steel-signage'], width: 1600, height: 1200 },
  { src: '/images/gallery/displays-events/nosh-standee-side.jpg', alt: "Side view of the NOSH standee showing the gold mirror edge", category: 'displays', services: ['laser-cutting-custom-fabrication'], width: 900, height: 1600 },
  { src: '/images/gallery/displays-events/nosh-standee-hand.jpg', alt: "NOSH standee held up in the workshop after finishing", category: 'displays', services: ['laser-cutting-custom-fabrication'], width: 900, height: 1600 },
  { src: '/images/gallery/vehicle-wraps/nami-sunflower-van.jpg', alt: "Box truck wrapped in a painted flower-field artwork for Nami Art Gallery", category: 'vehicle-wraps', services: ['digital-large-format-printing'], width: 1200, height: 1600 },
  { src: '/images/gallery/vehicle-wraps/nami-sunflower-van-rear.jpg', alt: "Rear corner of the flower-field van wrap", category: 'vehicle-wraps', services: ['digital-large-format-printing'], width: 1200, height: 1600 },
  { src: '/images/gallery/vehicle-wraps/nami-manilart-side.jpg', alt: "Nami Art Gallery Manilart truck wrap, full side", category: 'vehicle-wraps', services: ['digital-large-format-printing'], width: 1600, height: 1200 },
  { src: '/images/gallery/vehicle-wraps/nami-manilart-angle.jpg', alt: "Manilart truck wrap seen from the front corner", category: 'vehicle-wraps', services: ['digital-large-format-printing'], width: 1200, height: 1600 },
  { src: '/images/gallery/vehicle-wraps/nami-manilart-rear-angle.jpg', alt: "Manilart truck wrap seen from the rear corner", category: 'vehicle-wraps', services: ['digital-large-format-printing'], width: 1200, height: 1600 },
  { src: '/images/gallery/vehicle-wraps/nami-rear-doors.jpg', alt: "Rear door wrap with gold Nami logo, QR code and fleet markings", category: 'vehicle-wraps', services: ['digital-large-format-printing', 'uv-sticker-printing'], width: 1200, height: 1600 },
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

/* ------------------------------------------------------------------
   Client form (Dec 2026): the 7 services, word for word, each with its
   own page at /services/<slug>. Titles are the client's; the blurbs,
   lists and "good for" lines are written for the demo (see HANDOFF).
   ------------------------------------------------------------------ */
export type ServiceIcon = 'print' | 'letters' | 'sticker' | 'laser' | 'light' | 'event' | 'install';

export interface ServicePage {
  slug: string;
  title: string;
  navBlurb: string;
  icon: ServiceIcon;
  image: string;
  imageAlt: string;
  headline: string;
  intro: string;
  offerings: { name: string; detail: string }[];
  goodFor: string[];
  projectIds: string[];
}

export const whyChoose =
  'We combine printing, design, and in-house fabrication to deliver customized solutions in one place. Every product is digitally designed and computer-generated, then precision laser-cut using advanced equipment to ensure accurate dimensions, clean edges, consistent quality, and detailed finishes. With a focus on quality craftsmanship, affordable options, and reliable service, we help bring your brand to life.';

export const targetAudience = [
  'Small & Medium-Sized Businesses',
  'Corporate Clients',
  'Contractors',
  'Construction Agencies',
  'Individuals',
];

export const bestSeller = 'Signage Fabrication';
export const shopLine = 'Signage Fabrication all in one shop';
export const pricingNote = 'All are customized';

export const services: ServicePage[] = [
  {
    slug: 'digital-large-format-printing',
    title: 'Digital and Large-Format Printing',
    navBlurb: 'Tarpaulin, Sintra, wall graphics & vehicle wraps',
    icon: 'print',
    image: '/images/projects/nami-truck-side.jpg',
    imageAlt: 'Full side wrap printed in large format on a commercial box truck for Nami Art Gallery',
    headline: 'Big prints that stay sharp up close.',
    intro:
      'From a single tarpaulin to a full fleet of wrapped trucks, we print in large format on the material that fits the job, then cut, mount or install it for you.',
    offerings: [
      { name: 'Tarpaulin & Banners', detail: 'Store openings, promos, construction site hoardings and event banners in any size.' },
      { name: 'Sintra & Foam Boards', detail: 'Rigid printed boards for wall displays, menu boards and point-of-sale signs.' },
      { name: 'Wall & Window Graphics', detail: 'Full-colour murals, partner brand walls and frosted window vinyl.' },
      { name: 'Vehicle Wraps', detail: 'Full or partial wraps for cars, vans and box trucks that turn a fleet into moving billboards.' },
    ],
    goodFor: ['Store launches & sales', 'Construction hoardings', 'Fleet branding', 'Office walls'],
    projectIds: ['nami-truck-side', 'nami-sunflower-van', 'smartdent-trading', 'guadalupe-station'],
  },
  {
    slug: 'acrylic-stainless-steel-signage',
    title: 'Acrylic and Stainless Steel Signage',
    navBlurb: '3D built-up letters, mirror gold & silver logos',
    icon: 'letters',
    image: '/images/projects/casa-de-lucas.jpg',
    imageAlt: 'Mirror stainless steel script sign with warm halo lighting for Casa de Lucas',
    headline: 'Your logo, built in 3D and made to last.',
    intro:
      'Our signature work. Acrylic and stainless steel letters are drawn on the computer, laser-cut to the millimetre and finished by hand for storefronts, lobbies and reception walls.',
    offerings: [
      { name: '3D Built-Up Acrylic Letters', detail: 'Solid or lit channel letters in any colour, matte or gloss.' },
      { name: 'Mirror & Brushed Stainless', detail: 'Gold, silver and rose-gold finishes for premium lobbies and facades.' },
      { name: 'Halo-Lit & Backlit Signs', detail: 'Warm LED glow behind the letters for a clean night-time look.' },
      { name: 'Reception & Table-Top Signs', detail: 'Logo walls, standees and desk signs for clinics, offices and caterers.' },
    ],
    goodFor: ['Storefronts', 'Corporate lobbies', 'Clinics & salons', 'Cafes & restaurants'],
    projectIds: ['casa-de-lucas', 'typica-coffee', 'essence-derm', 'rsystem-facade'],
  },
  {
    slug: 'uv-sticker-printing',
    title: 'UV Printing and Sticker Printing',
    navBlurb: 'Direct UV print on acrylic, die-cut stickers & labels',
    icon: 'sticker',
    image: '/images/projects/smartdent-trading.jpg',
    imageAlt: 'Full-colour partner brand graphics and acrylic logo on the Smartdent Trading reception wall',
    headline: 'Full colour, printed straight onto almost anything.',
    intro:
      'UV printing puts sharp, fade-resistant colour directly on acrylic, Sintra, wood and metal. For smaller jobs we print and die-cut stickers, decals and labels in any shape.',
    offerings: [
      { name: 'Direct UV Print', detail: 'On acrylic, Sintra, wood, PVC and metal, with optional raised (textured) ink.' },
      { name: 'Die-Cut Stickers', detail: 'Custom shapes for packaging, products and giveaways.' },
      { name: 'Vinyl Decals & Labels', detail: 'Window decals, wall lettering and weatherproof product labels.' },
      { name: 'PVC IDs & QR Stands', detail: 'Corporate IDs and acrylic QR stands printed in-house.' },
    ],
    goodFor: ['Product labels', 'Office branding', 'Packaging', 'Corporate giveaways'],
    projectIds: ['smartdent-trading', 'nosh-standee', 'nami-truck-side'],
  },
  {
    slug: 'laser-cutting-custom-fabrication',
    title: 'Laser Cutting and Custom Fabrication',
    navBlurb: 'Precision cut acrylic, metal & wood, built in-house',
    icon: 'laser',
    image: '/images/projects/cafe-wall-acrylic.jpg',
    imageAlt: 'Laser-cut matte black 3D acrylic lettering installed on a curved cafe wall',
    headline: 'Clean edges. Exact sizes. Built in our own shop.',
    intro:
      'Every piece is digitally designed and computer-generated, then precision laser-cut on our own equipment. If you can draw it, we can cut it, weld it and finish it. We take on all types of fabrication.',
    offerings: [
      { name: 'Laser Cutting', detail: 'Acrylic, wood, MDF and thin metal cut to your exact design.' },
      { name: 'Metal Fabrication', detail: 'Frames, brackets, pylons and stands, cut and welded in-house.' },
      { name: 'Displays & Pedestals', detail: 'Exhibition plinths, product displays and shop fixtures.' },
      { name: 'Custom One-Offs', detail: 'Trophies, plaques, wall art and anything else you have in mind.' },
    ],
    goodFor: ['Shop fixtures', 'Wall lettering', 'Exhibition displays', 'One-off pieces'],
    projectIds: ['cafe-wall-acrylic', 'viomi-pedestal', 'nosh-standee', 'nami-lightbox'],
  },
  {
    slug: 'lightboxes-illuminated-signage',
    title: 'Lightboxes and Illuminated Signage',
    navBlurb: 'Panaflex, ACP, Duratrans & LED signs that glow at night',
    icon: 'light',
    image: '/images/projects/guadalupe-station-wide.jpg',
    imageAlt: 'Illuminated EDSA Carousel transit station lightbox at Guadalupe',
    headline: 'Seen from the street, day and night.',
    intro:
      'Weatherproof lightboxes and LED signs for storefronts, malls and public spaces, from simple Panaflex boxes to double-sided transit signage for the EDSA Carousel.',
    offerings: [
      { name: 'Panaflex Lightboxes', detail: 'Heavy-duty illuminated fascia and pylon signs for outdoor use.' },
      { name: 'ACP Signage & Cladding', detail: 'Aluminium composite panel fascias with built-in lettering.' },
      { name: 'Duratrans & Fabric Lightboxes', detail: 'Crisp backlit menu boards and mall displays.' },
      { name: 'Blade & Double-Sided Signs', detail: 'Projecting signs seen from both directions of the street.' },
    ],
    goodFor: ['Storefronts', 'Malls & food parks', 'Transport & public works', 'Service centres'],
    projectIds: ['guadalupe-station', 'nami-lightbox', 'rsystem-facade', 'kubo-sa-bayan'],
  },
  {
    slug: 'event-backdrops-promotional-displays',
    title: 'Event Backdrops and Promotional Displays',
    navBlurb: 'Stage backdrops, booths, standees & photobooths',
    icon: 'event',
    image: '/images/gallery/displays-events/viomi-booth-backdrop.jpg',
    imageAlt: 'VIOMI Zone 3 Minerals exhibit booth with printed backdrop and lit pedestals',
    headline: 'Make the room look like your brand.',
    intro:
      'Backdrops, booths and displays for launches, trade shows, weddings and corporate events, printed and built in-house and set up on the day. Photobooth and Magazine Booth rentals are available through Disenyos Events & Creative.',
    offerings: [
      { name: 'Stage & Photo Backdrops', detail: 'Printed or built backdrops for launches, parties and press walls.' },
      { name: 'Trade-Show Booths', detail: 'Booth walls, counters, pedestals and lit product displays.' },
      { name: 'Standees & Roll-Ups', detail: 'Portable displays for lobbies, malls and events.' },
      { name: 'Photobooth & Magazine Booth', detail: 'Rentals through Disenyos Events & Creative.' },
    ],
    goodFor: ['Product launches', 'Trade shows', 'Corporate events', 'Weddings & parties'],
    projectIds: ['viomi-pedestal', 'nosh-standee', 'nami-truck-side'],
  },
  {
    slug: 'design-production-installation',
    title: 'Design, Production, and Installation',
    navBlurb: 'One team from first sketch to final hand-over',
    icon: 'install',
    image: '/images/projects/guadalupe-station-install.jpg',
    imageAlt: 'Disenyos crew installing the Guadalupe EDSA Carousel station sign',
    headline: 'One team, from the first sketch to the last bolt.',
    intro:
      'We measure your site, design the sign, show you a realistic mock-up, build it in our shop and install it with our own crew, anywhere in Metro Manila and the provinces.',
    offerings: [
      { name: 'Site Survey & Measuring', detail: 'We visit, measure and check power and mounting points.' },
      { name: 'Design & 3D Mock-Up', detail: 'Computer layouts that show the sign on your actual wall before we build.' },
      { name: 'Production', detail: 'Printing, cutting, bending, wiring and testing in our own workshop.' },
      { name: 'Installation & Hand-Over', detail: 'Safe mounting by trained crew, nationwide.' },
    ],
    goodFor: ['Contractors', 'Construction agencies', 'New branches', 'Rebranding'],
    projectIds: ['guadalupe-station', 'rsystem-facade', 'kubo-sa-bayan'],
  },
];
