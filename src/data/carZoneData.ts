import heroBayImg from '../assets/images/hero_car_zone_bay_1796202656197.jpg';
import beforeDirtyImg from '../assets/images/before_dirty_car_1796202657763.jpg';
import afterDetailedImg from '../assets/images/after_detailed_car_1796202657192.jpg';
import foamWashImg from '../assets/images/service_foam_wash_1796202658049.jpg';
import interiorDetailImg from '../assets/images/service_interior_detail_1796202659003.jpg';
import paintPolishImg from '../assets/images/service_paint_polish_1796202659457.jpg';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: 'Car Wash' | 'Detailing' | 'Protection';
  summary: string;
  scope: string[];
  recommendedFor: string;
  image?: string;
  featured?: boolean;
}

export interface VehicleTypeOption {
  id: string;
  label: string;
  examples: string;
}

export interface TimePreferenceOption {
  id: string;
  label: string;
  windowLabel: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Detailing Bay' | 'Wash & Foam' | 'Interior & Paint';
  caption: string;
  image: string;
  conceptNote: string;
}

export type EnquiryStatus = 'New Enquiry' | 'Confirmed' | 'In Bay' | 'Completed';

export interface SampleEnquiry {
  id: string;
  customerName: string;
  phone: string;
  vehicleType: string;
  vehicleModel: string;
  services: string[];
  preferredDate: string;
  timePreference: string;
  status: EnquiryStatus;
  notes: string;
  isUserCreated?: boolean;
}

export const BUSINESS_INFO = {
  name: 'CAR ZONE SERVICE STATION',
  shortName: 'CAR ZONE',
  address: 'Plot A-581, Sector 11-B, North Karachi',
  city: 'Karachi, Pakistan',
  phoneDisplay: '0342-2933183',
  phoneHref: 'tel:+923422933183',
  whatsappNumberDisplay: '0342-2933183',
  tiktokHandle: '@car.zone528',
  tiktokUrl: 'https://www.tiktok.com/@car.zone528',
  mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Plot+A-581+Sector+11-B+North+Karachi',
} as const;

export const GENERATED_IMAGES = {
  heroBay: heroBayImg,
  beforeDirty: beforeDirtyImg,
  afterDetailed: afterDetailedImg,
  foamWash: foamWashImg,
  interiorDetail: interiorDetailImg,
  paintPolish: paintPolishImg,
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'snow-foam-wash',
    index: '01.',
    title: 'Precision Snow Foam Car Wash',
    category: 'Car Wash',
    summary:
      'High-density pH-neutral foam pre-soak engineered to lift North Karachi road dust safely before gentle microfiber contact washing.',
    scope: [
      'High-pressure underbody & wheel-arch rinse',
      'Thick pH-neutral snow foam dwell & two-bucket wash',
      'Alloy wheel face, barrel, and tire sidewall cleaning',
      'Spot-free microfiber towel & forced-air drying',
    ],
    recommendedFor: 'Daily drivers, hatchbacks, sedans, and SUVs',
    image: GENERATED_IMAGES.foamWash,
    featured: true,
  },
  {
    id: 'interior-deep-detail',
    index: '02.',
    title: 'Cabin & Interior Deep Detailing',
    category: 'Detailing',
    summary:
      'Comprehensive cabin extraction, crevice brushing, and non-greasy matte conditioning across upholstery, vents, and trim.',
    scope: [
      'Deep vacuuming of carpets, floor mats, and seat rails',
      'Leather, fabric, or Alcantara safe surface cleansing',
      'Dashboard, console, and AC louver precision detailing',
      'Streak-free interior glass & odor neutralization',
    ],
    recommendedFor: 'Family vehicles, daily commuters, and pre-sale prep',
    image: GENERATED_IMAGES.interiorDetail,
    featured: true,
  },
  {
    id: 'paint-correction',
    index: '03.',
    title: 'Multi-Stage Paint Correction & Polish',
    category: 'Detailing',
    summary:
      'Machine-assisted swirl, oxidation, and light wash-marring refinement designed to restore optical clarity and deep gloss.',
    scope: [
      'Chemical iron fallout & clay-bar decontamination',
      'LED inspection mapping of clearcoat imperfections',
      'Dual-action machine compounding and finishing polish',
      'Panel wipe-down for pure reflection clarity',
    ],
    recommendedFor: 'Dark clearcoats, sedans, and weathered finishes',
    image: GENERATED_IMAGES.paintPolish,
  },
  {
    id: 'ceramic-protection',
    index: '04.',
    title: 'Ceramic & Sealant Surface Protection',
    category: 'Protection',
    summary:
      'Hydrophobic exterior barrier formulated to help repel dust, UV harshness, and road grime between routine washes.',
    scope: [
      'Pre-coating surface degreasing and prep wipe',
      'Paintwork ceramic or polymer sealant application',
      'Trim and exterior plastic UV dressing',
      'Hydrophobic glass beading treatment',
    ],
    recommendedFor: 'Newly painted cars, SUVs, and highway commuters',
  },
  {
    id: 'engine-bay-care',
    index: '05.',
    title: 'Engine Bay Degreasing & Dressing',
    category: 'Detailing',
    summary:
      'Controlled low-moisture engine compartment cleaning with sensitive component masking and satin factory finish dressing.',
    scope: [
      'Electrical sensor & alternator protective masking',
      'Oil-film and dust agitation with soft detailing brushes',
      'Low-pressure rinse and compressed air drying',
      'Dry-to-touch OEM satin plastic & hose dressing',
    ],
    recommendedFor: 'Routine maintenance and inspection readiness',
  },
  {
    id: 'headlight-trim',
    index: '06.',
    title: 'Headlight Clarity & Exterior Trim Care',
    category: 'Protection',
    summary:
      'Targeted restoration for sun-hazed headlamp lenses and faded black exterior moldings to sharpen night visibility and contrast.',
    scope: [
      'Multi-grit wet sanding for oxidized lens haze',
      'Optical rotary polishing to restore clarity',
      'UV protective lens sealant application',
      'Bumper trim and cowl satin restoration',
    ],
    recommendedFor: 'Older vehicles and sun-exposed daily drivers',
  },
];

export const VEHICLE_TYPES: VehicleTypeOption[] = [
  { id: 'hatchback', label: 'Hatchback', examples: 'Alto, Swift, Picanto, Cultus' },
  { id: 'sedan', label: 'Sedan', examples: 'Corolla, Civic, City, Yaris' },
  { id: 'crossover', label: 'Crossover / MPV', examples: 'Sportage, Tucson, HR-V, BR-V' },
  { id: 'suv', label: 'SUV / 4x4', examples: 'Fortuner, Prado, Hilux, Revo' },
  { id: 'coupe', label: 'Sports / Coupe', examples: 'Performance & Collector Builds' },
];

export const TIME_PREFERENCES: TimePreferenceOption[] = [
  { id: 'morning', label: 'Morning Preference', windowLabel: 'Preferred Early Slot (Confirm via Call)' },
  { id: 'midday', label: 'Midday Preference', windowLabel: 'Preferred Midday Slot (Confirm via Call)' },
  { id: 'afternoon', label: 'Afternoon Preference', windowLabel: 'Preferred Afternoon Slot (Confirm via Call)' },
  { id: 'evening', label: 'Evening Preference', windowLabel: 'Preferred Late Slot (Confirm via Call)' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-hero-bay',
    title: 'Main Detailing & Lighting Bay',
    category: 'Detailing Bay',
    caption: 'Overhead linear studio lighting layout designed for clearcoat inspection.',
    image: GENERATED_IMAGES.heroBay,
    conceptNote: 'Concept Visual · AI-Generated Studio Render',
  },
  {
    id: 'gal-foam-wash',
    title: 'Thick Snow Foam Pre-Wash',
    category: 'Wash & Foam',
    caption: 'Dense foam dwell lifting heavy dust particles before contact washing.',
    image: GENERATED_IMAGES.foamWash,
    conceptNote: 'Concept Visual · AI-Generated Studio Render',
  },
  {
    id: 'gal-interior',
    title: 'Cockpit & Leather Conditioning',
    category: 'Interior & Paint',
    caption: 'Matte conditioned surfaces with brushed metallic and contrast trim care.',
    image: GENERATED_IMAGES.interiorDetail,
    conceptNote: 'Concept Visual · AI-Generated Studio Render',
  },
  {
    id: 'gal-polish',
    title: 'Dual-Action Paint Refinement',
    category: 'Interior & Paint',
    caption: 'Precision machine polishing setup for mirror-depth clearcoat clarity.',
    image: GENERATED_IMAGES.paintPolish,
    conceptNote: 'Concept Visual · AI-Generated Studio Render',
  },
  {
    id: 'gal-after-sedan',
    title: 'Finished Gloss Inspection',
    category: 'Detailing Bay',
    caption: 'Post-detail clearcoat reflection and alloy wheel finish presentation.',
    image: GENERATED_IMAGES.afterDetailed,
    conceptNote: 'Concept Visual · AI-Generated Studio Render',
  },
  {
    id: 'gal-before-sedan',
    title: 'Pre-Service Road Film Assessment',
    category: 'Wash & Foam',
    caption: 'Incoming dust and lower-panel buildup prior to decontamination.',
    image: GENERATED_IMAGES.beforeDirty,
    conceptNote: 'Concept Visual · AI-Generated Studio Render',
  },
];

export const INITIAL_SAMPLE_ENQUIRIES: SampleEnquiry[] = [
  {
    id: 'CZ-SAMPLE-101',
    customerName: 'Bilal Ahmed (Sample)',
    phone: '0300-0000101',
    vehicleType: 'Sedan',
    vehicleModel: 'Toyota Corolla Altis (Demo)',
    services: ['Precision Snow Foam Car Wash', 'Cabin & Interior Deep Detailing'],
    preferredDate: '2026-12-03',
    timePreference: 'Morning Preference',
    status: 'New Enquiry',
    notes: 'Sample enquiry record demonstrating dust & cabin refresh request.',
  },
  {
    id: 'CZ-SAMPLE-102',
    customerName: 'Usman Raza (Sample)',
    phone: '0321-0000102',
    vehicleType: 'Crossover / MPV',
    vehicleModel: 'Kia Sportage AWD (Demo)',
    services: ['Multi-Stage Paint Correction & Polish', 'Ceramic & Sealant Surface Protection'],
    preferredDate: '2026-12-03',
    timePreference: 'Midday Preference',
    status: 'Confirmed',
    notes: 'Sample record for swirl inspection and protective sealant.',
  },
  {
    id: 'CZ-SAMPLE-103',
    customerName: 'Hamza Siddiqui (Sample)',
    phone: '0333-0000103',
    vehicleType: 'SUV / 4x4',
    vehicleModel: 'Toyota Fortuner (Demo)',
    services: ['Precision Snow Foam Car Wash', 'Engine Bay Degreasing & Dressing'],
    preferredDate: '2026-12-04',
    timePreference: 'Afternoon Preference',
    status: 'In Bay',
    notes: 'Sample record showing active bay workflow demonstration.',
  },
  {
    id: 'CZ-SAMPLE-104',
    customerName: 'Saad Khan (Sample)',
    phone: '0345-0000104',
    vehicleType: 'Hatchback',
    vehicleModel: 'Suzuki Swift GLX (Demo)',
    services: ['Precision Snow Foam Car Wash', 'Headlight Clarity & Exterior Trim Care'],
    preferredDate: '2026-12-02',
    timePreference: 'Evening Preference',
    status: 'Completed',
    notes: 'Sample record illustrating completed enquiry status.',
  },
];
