/**
 * 2027 rebuild — curated content for the new site design.
 * Facts (NAP, services, areas) still come from site.ts / services.ts / areas.ts.
 * This file only picks photos and holds layout copy for the new pages.
 */
import type { ServiceSlug } from "./services";

const r = (id: string) => `/images/retouched/stc-${id}.jpg`;
const d = (id: string) => `/images/20260508_${id}.jpg`;

export const photos = {
  heroPoster: "/images/retouched/stc-tiny-township-landscaping.jpg",
  heroVideo: "/video/home-hero.mp4",
  filmVideo: "/video/Stuart Thomas Construction - Tiny Township.mp4",
  filmPoster: "/images/drone-site-reveal-poster.jpg",
  beachArmour: d("105835"),
  waterfrontPatio: d("110051"),
  stoneStairs: d("110106"),
  stoneStairsSlope: d("110056"),
  rockGarden: d("110330"),
  boulderWall: d("110404"),
  walkway: d("110114"),
  firePit: d("102632"),
  modernDrive: d("102628"),
  riverRockDrive: d("105516"),
  gradedPad: d("110558"),
  buildingPad: d("093859"),
  longDrive: d("110917"),
  gardenPath: r("321"),
  woodedPath: r("012"),
  flagstoneYard: r("040"),
  riverRockYard: r("004"),
  mossBoulders: r("336"),
  plantingBed: r("331"),
  hitachiFront: r("298"),
  excavatorDig: r("116"),
  excavatorGravel: r("274"),
  excavatorBerm: r("240"),
  bobcatGravel: r("090"),
  operatorCab: r("152"),
  crewWalk: r("162"),
  loaderOperator: r("264"),
  snowHero: "/images/snow-removal/commercial-lot-loader.png",
  snowNight: "/images/snow-removal/hero-storm-plow.png",
  snowFleet: "/images/snow-removal/stock-loader-fleet-snow.jpg",
  snowPush: "/images/snow-removal/stock-loader-pushing-snow.jpg",
  snowLot: "/images/snow-removal/stock-skid-steer-snow.jpg",
  snowYardNight: "/images/snow-removal/stock-excavator-snow.jpg",
  snowRoad: "/images/snow-removal/rural-road-clearing.png",
  rediRockLogo: "/images/partners/redi-rock-logo.png",
  sarjeantLogo: "/images/partners/sarjeant-co-logo.png",
} as const;

/** One photo per service for cards and heroes on the new design. */
export const serviceCover: Record<ServiceSlug, { src: string; alt: string }> = {
  "armour-stone": { src: photos.boulderWall, alt: "Armour stone retaining wall beside a cottage deck" },
  "waterfront-stone-work": { src: photos.beachArmour, alt: "Armour stone steps leading down to a Georgian Bay beach" },
  landscaping: { src: photos.riverRockYard, alt: "Finished yard with river rock bed and flagstone path" },
  hardscaping: { src: photos.firePit, alt: "Gravel patio with fire pit and stone border" },
  excavation: { src: photos.hitachiFront, alt: "Hitachi excavator on a residential site in Tiny Township" },
  "commercial-snow-removal": { src: photos.snowHero, alt: "Loader clearing snow on a commercial lot" },
};

/** Extra photos shown in each service page's photo strip. */
export const serviceGallery: Record<ServiceSlug, { src: string; alt: string }[]> = {
  "armour-stone": [
    { src: photos.riverRockDrive, alt: "River rock and boulder retaining along a gravel drive" },
    { src: photos.stoneStairs, alt: "Armour stone stairs set into a slope" },
    { src: photos.rockGarden, alt: "Armour stone rock garden under a pergola" },
  ],
  "waterfront-stone-work": [
    { src: photos.waterfrontPatio, alt: "Stone patio facing the water" },
    { src: photos.stoneStairsSlope, alt: "Stone staircase down a waterfront slope" },
    { src: photos.boulderWall, alt: "Boulder wall at the shoreline" },
  ],
  landscaping: [
    { src: photos.mossBoulders, alt: "Natural boulders and planting beds" },
    { src: photos.gardenPath, alt: "Garden path through a landscaped yard" },
    { src: photos.plantingBed, alt: "Planting bed with stone edging" },
  ],
  hardscaping: [
    { src: photos.walkway, alt: "Covered walkway with stone borders" },
    { src: photos.modernDrive, alt: "Modern home with gravel and stone landscaping" },
    { src: photos.flagstoneYard, alt: "Flagstone path across a lawn" },
  ],
  excavation: [
    { src: photos.excavatorDig, alt: "Excavator and skid steer working together" },
    { src: photos.bobcatGravel, alt: "Track loader spreading gravel" },
    { src: photos.gradedPad, alt: "Graded site ready for the next phase" },
  ],
  "commercial-snow-removal": [
    { src: photos.snowNight, alt: "Plow working through a storm at night" },
    { src: photos.snowFleet, alt: "Loaders lined up in the snow" },
    { src: "/images/snow-removal/rural-road-clearing.png", alt: "Loader clearing a rural road" },
  ],
};

/** Premium display names for the new design (slugs and SEO titles stay in services.ts). */
export const serviceDisplayName: Record<ServiceSlug, string> = {
  "armour-stone": "Armour Stone",
  "waterfront-stone-work": "Waterfront Stone Work",
  landscaping: "Landscape Design & Garden Living",
  hardscaping: "Outdoor Living & Hardscape",
  excavation: "Excavation & Site Work",
  "commercial-snow-removal": "Commercial Snow Removal",
};

/** Short, elevated card copy for the new design. */
export const servicePitch: Record<ServiceSlug, string> = {
  "armour-stone":
    "Massive, hand-placed armour stone walls and terraces that hold a shoreline for generations and look like they were always there.",
  "waterfront-stone-work":
    "Stone stairs, landings and shoreline retaining that carry you from the cottage to the water, built for ice, wind and Georgian Bay winters.",
  landscaping:
    "Complete garden living spaces, designed in depth and built over months, not weekends. Planting, stone and grade composed as one place.",
  hardscaping:
    "Patios, walkways, fire features and outdoor rooms with a proper structural base underneath, so they stay level and beautiful.",
  excavation:
    "Our own excavators and track loaders for grading, drainage and site prep, so every build above grade starts on solid ground.",
  "commercial-snow-removal":
    "Commercial and industrial plowing, salting and haul-outs across Tiny, Midland, Tay and Penetanguishene. 24/7 storm response.",
};

export const homeFacts = [
  { value: "Since 2004", label: "Building on Georgian Bay from Tiny Township" },
  { value: "In print", label: "Featured in cottage and luxury living magazines" },
  { value: "Design-build", label: "One team from concept to final stone" },
] as const;

export const processSteps = [
  {
    title: "Walk the land",
    body: "We start on site with you: the shoreline, the slope, the light, how you want to live outside. No charge for the first visit.",
  },
  {
    title: "Design in depth",
    body: "Stone selection, levels, drainage, planting and the way each space connects, worked out before a machine arrives.",
  },
  {
    title: "Build with patience",
    body: "Our own crew and equipment handle excavation, base and stone. Signature projects can take a full season, and we take the time it needs.",
  },
  {
    title: "Live in it",
    body: "Final grade, planting and finishing, then a walk-through together. A space built to be enjoyed for decades.",
  },
] as const;

export const whyUs = [
  {
    title: "Craft you can see from the water",
    body: "Every stone is chosen and placed by eye for fit, scale and line. The result reads as natural, not installed.",
  },
  {
    title: "Engineered beneath the surface",
    body: "Base, drainage and compaction come first, so walls and terraces hold through ice push and freeze-thaw.",
  },
  {
    title: "One team, start to finish",
    body: "Design, excavation, stone and planting stay with one crew. No hand-offs, no gaps between trades.",
  },
  {
    title: "Straight answers",
    body: "Itemized pricing and clear communication through every phase of a long build.",
  },
] as const;

export type PortfolioCategory =
  | "armour-stone"
  | "waterfront"
  | "landscaping"
  | "hardscaping"
  | "excavation";

export const portfolioFilters: { id: "all" | PortfolioCategory; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "armour-stone", label: "Armour stone" },
  { id: "waterfront", label: "Waterfront" },
  { id: "landscaping", label: "Landscaping" },
  { id: "hardscaping", label: "Hardscaping" },
  { id: "excavation", label: "Excavation" },
];

export type PortfolioItem = {
  src: string;
  title: string;
  category: PortfolioCategory;
  tall?: boolean;
};

export const portfolio: PortfolioItem[] = [
  { src: photos.beachArmour, title: "Armour stone steps to the beach", category: "waterfront" },
  { src: photos.riverRockYard, title: "River rock bed and flagstone lawn path", category: "landscaping" },
  { src: photos.hitachiFront, title: "Site prep with the Hitachi", category: "excavation" },
  { src: photos.stoneStairs, title: "Armour stone stair run", category: "armour-stone", tall: true },
  { src: photos.firePit, title: "Gravel patio and fire pit", category: "hardscaping" },
  { src: photos.waterfrontPatio, title: "Waterfront stone patio", category: "waterfront" },
  { src: photos.mossBoulders, title: "Natural boulder garden", category: "landscaping" },
  { src: photos.boulderWall, title: "Boulder wall beside the deck", category: "armour-stone" },
  { src: photos.walkway, title: "Covered walkway with stone borders", category: "hardscaping", tall: true },
  { src: photos.excavatorDig, title: "Excavator and track loader on a lot", category: "excavation" },
  { src: photos.rockGarden, title: "Rock garden under the pergola", category: "armour-stone" },
  { src: photos.gardenPath, title: "Stepping-stone garden path", category: "landscaping", tall: true },
  { src: photos.stoneStairsSlope, title: "Stone stairs down the slope", category: "waterfront", tall: true },
  { src: photos.modernDrive, title: "Gravel courtyard landscaping", category: "hardscaping" },
  { src: photos.excavatorGravel, title: "Gravel base going in", category: "excavation" },
  { src: photos.riverRockDrive, title: "River rock and boulder edging", category: "armour-stone" },
  { src: photos.flagstoneYard, title: "Flagstone path through the yard", category: "landscaping", tall: true },
  { src: photos.bobcatGravel, title: "Track loader spreading gravel", category: "excavation" },
  { src: photos.longDrive, title: "Long gravel drive, graded and edged", category: "excavation" },
  { src: photos.plantingBed, title: "Stone-edged planting bed", category: "landscaping" },
];

/** Commercial snow towns (confirmed by Amy, Dec 2026). */
export const snowTownNames = ["Tiny Township", "Midland", "Tay Township", "Penetanguishene"] as const;

export const homeFaqs = [
  {
    q: "Which areas do you work in?",
    a: "We're based in Tiny Township and build across Wasaga Beach, Collingwood and the South Georgian Bay shoreline. Commercial snow removal covers Tiny Township, Midland, Tay and Penetanguishene.",
  },
  {
    q: "How long does a signature project take?",
    a: "It depends on the scope. A set of waterfront stairs may take weeks; a complete outdoor living space can be a season-long build of around six months. We give you a realistic schedule after the site visit.",
  },
  {
    q: "Is the first site visit free?",
    a: "Yes. We walk the property with you, talk through ideas and next steps. There's no cost and no pressure.",
  },
  {
    q: "Can one company handle the digging, stone and landscaping?",
    a: "Yes, and that's the point. One crew handles excavation, drainage, stone and finishing, so there are no gaps between trades.",
  },
  {
    q: "Do you install Redi-Rock as well as natural armour stone?",
    a: "Yes. When an engineer specifies modular retaining, we install Redi-Rock systems supplied by The Sarjeant Co. Natural armour stone is still our core craft.",
  },
  {
    q: "Do you plow residential driveways?",
    a: "No. Our snow service is commercial and industrial only: factories, warehouses, offices, retail plazas and business lots.",
  },
] as const;

/** Press feature (confirmed by Amy from the printed magazine). Do not reproduce magazine photos. */
export const press = {
  magazine: "Our Homes",
  edition: "Summer 2025 · Barrie, Orillia, Midland, Innisfil",
  feature: "Georgian Bay Garden Tour",
  summary:
    "Stuart's garden work was chosen for the cover of Our Homes' Georgian Bay Garden Tour issue, with two more of our projects featured inside.",
  stories: [
    { title: "On the cover", note: "Stepping-stone path and river-rock bed on a forest lot" },
    { title: "Nature's Allure", note: "Georgian Heights · a curated woodland garden inspired by the Wye Marsh" },
    { title: "Beachfront Bliss", note: "Georgian Heights · a coastal garden and drainage rebuild on the waterfront" },
  ],
  image: "/images/retouched/stc-341.jpg",
  imageAlt: "Stepping-stone path and river-rock bed in a forested Georgian Bay garden",
} as const;
