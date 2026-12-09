/**
 * Commercial snow removal — one landing page per town for local search.
 * Each page needs its own wording (search engines ignore near-duplicate pages).
 * Keep claims factual: commercial/industrial only, 24/7 storm response,
 * plowing, salting, sanding, walkways, loading docks, haul-outs, seasonal contracts.
 */

export type SnowTownSlug = "midland" | "penetanguishene" | "tay" | "tiny-township";

export type SnowTown = {
  slug: SnowTownSlug;
  name: string;
  /** Used in headings: "Commercial snow removal in {inName}" */
  inName: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  local: string;
  communities: string[];
  propertyFocus: string[];
  faqs: { q: string; a: string }[];
};

export const snowTowns: SnowTown[] = [
  {
    slug: "midland",
    name: "Midland",
    inName: "Midland",
    metaTitle: "Commercial Snow Removal Midland ON | Plowing & Salting",
    metaDescription:
      "Commercial and industrial snow removal in Midland, Ontario. Lot plowing, salting, sidewalk clearing, loading docks and snow haul-outs with 24/7 storm response. Request a seasonal quote.",
    intro:
      "Midland's industrial parks, plazas and office lots can't wait for the storm to pass. We keep commercial properties open with heavy equipment, salting and 24/7 storm response all winter.",
    local:
      "From manufacturing sites and warehouses to retail plazas along the main commercial corridors, Midland properties see lake-effect snow off Georgian Bay that can stack up fast. We plan each site around its entrances, truck routes and storage areas so lots stay usable through the heaviest stretches of the season.",
    communities: ["Midland", "Midland industrial parks", "Downtown Midland", "Highway 12 & 93 corridors"],
    propertyFocus: ["Factories & manufacturing", "Warehouses & logistics", "Retail plazas", "Offices & medical buildings"],
    faqs: [
      {
        q: "Do you offer seasonal snow contracts in Midland?",
        a: "Yes. Seasonal commercial contracts give Midland businesses priority storm response and one point of contact for the whole winter.",
      },
      {
        q: "Can you clear loading docks and truck courts in Midland?",
        a: "Yes. We keep docks, truck courts and drive lanes open so shipping and receiving keep moving during storms.",
      },
      {
        q: "Do you remove snow from site when the banks get too big?",
        a: "Yes. When storage runs out we haul snow off-site with loaders and trucks to bring back parking and sightlines.",
      },
    ],
  },
  {
    slug: "penetanguishene",
    name: "Penetanguishene",
    inName: "Penetanguishene",
    metaTitle: "Commercial Snow Removal Penetanguishene | Plowing & Salting",
    metaDescription:
      "Commercial snow plowing, salting and ice control in Penetanguishene, Ontario. Parking lots, entrances, walkways and haul-outs for businesses and industrial sites. 24/7 storm response.",
    intro:
      "Commercial snow removal for Penetanguishene businesses, institutions and industrial sites. Plowing, salting, walkway clearing and haul-outs, with crews ready around the clock when storms roll in off the bay.",
    local:
      "Penetanguishene sits right on the water, so winter brings heavy, wet snow and quick freeze-ups. We pair plowing with salting and sanding on entrances and walkways to cut slip-and-fall risk, and we schedule follow-up passes so lots are ready before staff and customers arrive.",
    communities: ["Penetanguishene", "Main Street businesses", "Waterfront & marina properties", "Industrial lots"],
    propertyFocus: ["Commercial buildings", "Institutional & healthcare sites", "Retail & restaurants", "Industrial yards"],
    faqs: [
      {
        q: "Do you service businesses in Penetanguishene?",
        a: "Yes. We provide commercial and industrial snow removal across Penetanguishene, including parking lots, entrances, walkways and loading areas.",
      },
      {
        q: "Is salting included?",
        a: "Ice control can be built into a seasonal plan or quoted per visit. We tailor salt and sand to your site and traffic.",
      },
      {
        q: "Do you plow residential driveways in Penetanguishene?",
        a: "No. Our snow service is commercial and industrial only.",
      },
    ],
  },
  {
    slug: "tay",
    name: "Tay Township",
    inName: "Tay Township",
    metaTitle: "Commercial Snow Removal Tay Township | Victoria Harbour & Port McNicoll",
    metaDescription:
      "Commercial snow removal in Tay Township, Ontario: Victoria Harbour, Port McNicoll, Waubaushene and Waverley. Plowing, salting, haul-outs and 24/7 storm response for businesses.",
    intro:
      "Plowing, salting and snow haul-outs for commercial and industrial properties across Tay Township, from Victoria Harbour and Port McNicoll to Waubaushene and Waverley.",
    local:
      "Tay's commercial properties are spread out, from highway-side businesses to yards and shops in smaller communities. We route equipment so each site gets cleared on time, and bring loaders for the big storage piles that build up on larger lots through a long winter.",
    communities: ["Victoria Harbour", "Port McNicoll", "Waubaushene", "Waverley"],
    propertyFocus: ["Highway-side businesses", "Contractor & equipment yards", "Commercial plazas", "Industrial properties"],
    faqs: [
      {
        q: "Which parts of Tay Township do you cover?",
        a: "We service commercial properties across Tay Township, including Victoria Harbour, Port McNicoll, Waubaushene and Waverley.",
      },
      {
        q: "How fast do you respond during a storm?",
        a: "Contracted commercial sites are prioritized as storms develop. Ask about response windows for your property when you request a quote.",
      },
      {
        q: "Can you handle large lots and yards?",
        a: "Yes. We run heavy equipment, including loaders, that can move and stack snow on large commercial and industrial lots.",
      },
    ],
  },
  {
    slug: "tiny-township",
    name: "Tiny Township",
    inName: "Tiny Township",
    metaTitle: "Commercial Snow Removal Tiny Township | Perkinsfield & Lafontaine",
    metaDescription:
      "Local commercial snow removal in Tiny Township, Ontario. Plowing, salting and haul-outs for businesses in Perkinsfield, Lafontaine, Wyevale and along the Tiny Beaches. 24/7 storm response.",
    intro:
      "Tiny Township is home base. We run commercial snow routes for businesses, shops and industrial properties right here, from Perkinsfield and Lafontaine to Wyevale and the Tiny Beaches.",
    local:
      "Being based in Tiny Township means our equipment is already close when a storm hits. Rural roads, open fields and wind off Georgian Bay create drifting that can close a lot in hours; we plan for that with return passes and ice control so your property stays open.",
    communities: ["Perkinsfield", "Lafontaine", "Wyevale", "Balm Beach & Tiny Beaches"],
    propertyFocus: ["Local businesses", "Commercial & farm-adjacent yards", "Seasonal commercial properties", "Industrial sites"],
    faqs: [
      {
        q: "Are you based in Tiny Township?",
        a: "Yes. Stuart Thomas Construction is based in Tiny Township, so our crews and equipment are close to local commercial sites when storms hit.",
      },
      {
        q: "Do you handle drifting on open properties?",
        a: "Yes. Wind off the bay causes heavy drifting on open lots. We schedule return passes during and after storms to keep access clear.",
      },
      {
        q: "Do you offer seasonal contracts?",
        a: "Yes. Seasonal commercial contracts give your property priority service and reliable coverage all winter.",
      },
    ],
  },
];

export function getSnowTown(slug: string): SnowTown | undefined {
  return snowTowns.find((t) => t.slug === slug);
}
