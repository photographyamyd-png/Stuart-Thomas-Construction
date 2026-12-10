import type { ServiceSlug } from "./services";

/**
 * Long-form service copy for the flagship service template.
 * Keep it factual: describe how the work is done, never invent numbers,
 * awards or project details we have not confirmed with Stuart.
 */
export type ServiceDeep = {
  /** Heading above the statement. */
  title?: string;
  statement: string;
  /** One line set large over the full-width photo break. */
  pull?: string;
  /** Extra detail shown under each sub-service, matched by index. */
  subDetail?: string[];
  craft?: { title: string; body: string }[];
  uses?: string[];
};

export const serviceDeep: Partial<Record<ServiceSlug, ServiceDeep>> = {
  "armour-stone": {
    title: "The backbone of a Georgian Bay property",
    pull: "Done well, armour stone looks like it was always part of the land.",
    statement:
      "Armour stone is the backbone of a Georgian Bay property. Massive, quarried blocks set by machine and finished by eye, it holds a slope, stops a shoreline from washing away and turns a grade change into terraces you can live on. Done well, it looks like it was always part of the land.",
    subDetail: [
      "Tiered walls turn a steep lot into usable levels for driveways, gardens and seating. Each tier is set back and drained so the load is spread down the slope rather than pushing against one wall.",
      "Shoreline walls take the hardest abuse on the property: waves, spring ice push and water levels that change through the season. We plan the toe, the drainage behind the stone and the transition to the beach before the first block is lifted.",
      "The top of a wall is what you see every day. We tie the cap into the lawn, deck or stairs so the line reads clean from the house and from the water.",
    ],
    craft: [
      {
        title: "The stone",
        body: "Armour stone is large, quarried natural stone with flat bedding faces that let each block sit solidly on the one below. We select pieces for size, colour and face so the wall reads as one composition, not a row of blocks.",
      },
      {
        title: "The base",
        body: "Most of the work is invisible. We excavate to firm ground, build a compacted aggregate base and add drainage stone and fabric behind the wall, so water can escape instead of building pressure through the freeze-thaw season.",
      },
      {
        title: "The placement",
        body: "The largest stones go in first. Every block is set by machine, then checked and adjusted for bearing, batter and line before the next one is placed. It is slow, and that is the point.",
      },
      {
        title: "The finish",
        body: "Joints are chinked, the top is tied cleanly into grade and the area is left ready for planting, steps or a patio. Where an engineer specifies modular retaining, we install Redi-Rock systems with the same base and drainage standards.",
      },
    ],
    uses: [
      "Shoreline protection against waves and ice",
      "Terraced gardens on steep cottage lots",
      "Driveway and parking retaining",
      "Stone steps set into armour stone walls",
      "Fire pit and seating walls",
      "Transitions between decks, lawns and beaches",
    ],
  },
};
