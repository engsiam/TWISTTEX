import type { FabricCategory, ShowcaseSwatch } from "../types";

/**
 * Buyer-facing sourcing index with nine top-level cards and scannable tags.
 * Wool / animal fibres are marked as future capability, not current offer.
 */

export const fabricCategories: FabricCategory[] = [
  {
    id: "woven",
    title: "01 — Woven",
    description:
      "Plain weaves, twills, denim, satin, fashion cloth and utility weights — developed to your construction, weight and finish targets.",
    pattern: "plain",
    palette: { base: "#EAE2CF", warp: "#F6F1E3", weft: "#D9CDB2" },
    span: "sm:col-span-2 lg:col-span-7",
    aspect: "aspect-[16/10]",
    tags: [
      "Poplin & plain weave",
      "Twill & gabardine",
      "Denim",
      "Satin & sateen",
      "Dobby & jacquard",
      "Linen & flax",
      "Cotton & blends",
      "Lightweight to utility",
    ],
  },
  {
    id: "knit",
    title: "02 — Knit",
    description:
      "Single jersey, double knits, ribs, piqué, fleece, terry, mesh and performance fabrics. Premium cotton options include combed, compact, mercerized, Pima, Supima, organic and Egyptian.",
    pattern: "knit",
    palette: { base: "#C6C0B2", warp: "#D6D1C4", weft: "#ABA393" },
    span: "sm:col-span-2 lg:col-span-5 lg:-mt-10",
    aspect: "aspect-[4/5] sm:aspect-[4/5] lg:aspect-auto lg:h-full",
    tags: [
      "Single jersey",
      "Double knits",
      "Rib & interlock",
      "Piqué",
      "Fleece & French terry",
      "Mesh & performance",
      "Ponte & scuba",
      "Pointelle & waffle",
      "Premium cotton",
    ],
  },
  {
    id: "denim",
    title: "03 — Denim",
    description:
      "Rigid to stretch denims from lightweight shirting to heavyweight bottoms, with wash and finish guidance.",
    pattern: "twill",
    palette: { base: "#33475E", warp: "#42586F", weft: "#232F3E" },
    span: "lg:col-span-5",
    aspect: "aspect-[4/5] sm:aspect-[16/9] lg:aspect-auto lg:h-full",
    tags: [
      "Rigid",
      "Stretch",
      "Recycled",
      "Cotton",
      "Tencel™",
      "Colored",
      "Raw",
      "Washed",
    ],
  },
  {
    id: "natural",
    title: "04 — Natural Fibres",
    description:
      "Cotton, linen, hemp and bast fibres with natural handfeel — breathable, traceable, developed to reference.",
    pattern: "basket",
    palette: { base: "#E0D2B4", warp: "#EEE2C8", weft: "#CDBA92" },
    span: "sm:col-span-2 lg:col-span-7",
    aspect: "aspect-[16/10]",
    tags: ["Cotton", "Linen", "Hemp", "Ramie"],
    futureTags: ["Wool & wool blends", "Cashmere · Alpaca · Mohair", "Silk"],
  },
  {
    id: "manmade",
    title: "05 — Man-made & Blended",
    description:
      "Polyester, nylon and regenerated cellulosics plus blends — for drape, durability and price engineering.",
    pattern: "herringbone",
    palette: { base: "#B4A384", warp: "#C7B89B", weft: "#9C8B6C" },
    span: "lg:col-span-4",
    aspect: "aspect-[4/5] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[19rem]",
    tags: [
      "Polyester",
      "Nylon",
      "Viscose",
      "Modal",
      "Lyocell",
      "Acrylic",
      "Blends",
    ],
  },
  {
    id: "sustainable",
    title: "06 — Sustainable",
    description:
      "Preferred-material options with chain-of-custody documentation. Certificates and test reports shared per programme.",
    pattern: "plain",
    palette: { base: "#A9B298", warp: "#BCC4AC", weft: "#8E987C" },
    span: "lg:col-span-4",
    aspect: "aspect-[4/5] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[19rem]",
    tags: ["Organic", "Recycled", "Regenerated", "Low-impact", "Certified"],
    badge: "Certified",
    certifications: [
      "GOTS",
      "GRS",
      "RCS",
      "OCS",
      "OEKO-TEX®",
      "FSC",
      "Better Cotton",
      "bluesign®",
    ],
  },
  {
    id: "technical",
    title: "07 — Technical & Performance",
    description:
      "Functional finishes and constructions for moisture, weather and wear — developed against the end use.",
    pattern: "twill",
    palette: { base: "#5E6B77", warp: "#71808D", weft: "#48545F" },
    span: "lg:col-span-4",
    aspect: "aspect-[4/5] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[19rem]",
    tags: [
      "Waterproof",
      "Breathable",
      "Wicking",
      "Stretch",
      "UV",
      "Antibacterial",
      "FR",
      "Outdoor",
    ],
    badge: "We also do",
  },
  {
    id: "fancy",
    title: "08 — Fancy & Fashion Fabrics",
    description:
      "Decorative fabrics and statement finishes, developed around your design reference.",
    pattern: "herringbone",
    palette: { base: "#8B7770", warp: "#B49A8A", weft: "#66544F" },
    span: "sm:col-span-2 lg:col-span-7",
    aspect: "aspect-[16/10]",
    tags: [
      "Embroidery bases",
      "Metallic",
      "Sequin",
      "Lurex",
      "Bouclé",
      "Chenille",
      "Burnout",
    ],
  },
  {
    id: "custom",
    title: "09 — Custom Development",
    description:
      "Custom composition, GSM, construction, finish and colour — share a swatch or tech pack to get started.",
    pattern: "herringbone",
    palette: { base: "#B0562F", warp: "#C26940", weft: "#8F4523" },
    span: "sm:col-span-2 lg:col-span-5",
    aspect: "lg:min-h-[12rem]",
    tags: ["Custom Composition", "Custom GSM", "Custom Construction", "Custom Finish", "Custom Colour"],
    badge: "One line",
  },
];

/** Full fabric breakdown from the meeting review, shown on demand below the cards. */
export const fabricDetailLists: import("../types").FabricDetailList[] = [
  {
    id: "woven-details",
    title: "Woven fabrics",
    groups: [
      { title: "Basic, plain and lightweight", items: ["Basic", "Smooth finish", "Poplin", "Plain weave", "Broadcloth", "Cambric", "Lawn", "Voile", "Muslin", "Calico", "Chiffon", "Georgette", "Organza", "Taffeta"] },
      { title: "Twill and denim", items: ["Twill", "Gabardine", "Drill", "Chino", "Herringbone", "Broken twill", "Rigid denim", "Stretch denim", "Comfort denim", "Raw denim", "Ecru denim", "Black denim", "Colored denim", "Recycled denim"] },
      { title: "Satin and textured weaves", items: ["Satin", "Sateen", "Charmeuse", "Duchesse satin", "Dobby", "Jacquard", "Seersucker", "Slub", "Crepe", "Ottoman", "Corduroy", "Ribbed cloth"] },
      { title: "Heavy and utility", items: ["Canvas", "Duck", "Oxford", "Ripstop", "Workwear"] },
      { title: "Fibres and blends", items: ["100% compositions", "Linen", "L/C", "L/V", "L/R", "L/P", "Hemp", "H/C", "Ramie", "Flax blends", "Lyocell / TENCEL™", "Modal", "Acrylic", "Rayon", "Cupro", "Bamboo viscose", "Acetate", "Nylon / spandex", "Recycled nylon", "Woven nylon", "Taslan"] },
    ],
  },
  {
    id: "knit-details",
    title: "Knitted fabrics",
    groups: [
      { title: "Single jersey", items: ["Fashion cotton", "Slub", "Compact", "Stretch", "Melange"] },
      { title: "Double knits and ribs", items: ["Interlock", "Ponte", "Double knit", "Scuba", "1×1 rib", "2×2 rib", "3×3 rib", "Fine rib", "Heavy rib"] },
      { title: "Piqué, fleece and terry", items: ["Basic piqué", "Honeycomb piqué", "Stretch piqué", "2-end fleece", "3-end fleece", "Brushed fleece", "Unbrushed fleece", "French terry", "Loopback", "Towelling", "Jacquard terry"] },
      { title: "Mesh and fashion knits", items: ["Mesh", "Birdseye", "Spacer", "Power mesh", "Sports mesh", "Jacquard", "Pointelle", "Waffle", "Ottoman knit", "Bouclé knit"] },
      { title: "Premium and special cotton", items: ["Combed", "Compact", "Mercerized", "Slub", "Pima cotton", "Supima cotton", "Organic cotton", "Egyptian cotton"] },
      { title: "Fibres and blends", items: ["Lyocell / TENCEL™", "Modal", "Acrylic", "Rayon", "Cupro", "Bamboo viscose", "Acetate", "Nylon / spandex", "Recycled nylon", "Nylon knit"] },
    ],
  },
  {
    id: "performance-details",
    title: "Functional and performance fabrics",
    groups: [
      { title: "Moisture and movement", items: ["Moisture wicking", "Quick dry", "Breathable", "Stretch", "4-way stretch", "Anti-odor", "Antibacterial", "UV protection"] },
      { title: "Protection", items: ["Waterproof", "Water repellent", "Windproof", "Flame resistant", "Anti-static", "Abrasion resistant", "Cut resistant"] },
      { title: "Outdoor constructions", items: ["Softshell", "Hardshell", "Membrane fabric", "Bonded fabric", "Laminated fabric", "Insulated fabric"] },
    ],
  },
  {
    id: "fancy-details",
    title: "Fancy and fashion fabrics",
    groups: [{ title: "Decorative constructions", items: ["Embroidery base", "Metallic", "Sequin", "Lurex", "Bouclé", "Chenille", "Burnout"] }],
  },
  {
    id: "future-fibres",
    title: "Future capability",
    groups: [
      {
        title: "Wool and animal-fibre fabrics",
        items: ["Wool suiting", "Wool twill", "Wool melton", "Wool flannel", "Wool crepe", "Wool jacquard", "Wool / polyester", "Wool / viscose", "Wool / nylon", "Wool / cashmere", "Cashmere", "Alpaca", "Mohair", "Silk", "Silk blends"],
        future: true,
      },
    ],
  },
];

/**
 * Fabric showcase — EDITABLE.
 * Drop real photos into /public/images/ and set `image` below.
 * When `image` is missing or fails to load, the weave pattern renders instead.
 */
export const showcaseSwatches: ShowcaseSwatch[] = [
  {
    id: "sw-cotton-poplin",
    title: "Cotton Poplin",
    note: "Crisp, smooth, shirting-grade",
    weave: "Plain weave",
    pattern: "plain",
    palette: { base: "#EDE7D6", warp: "#F8F3E6", weft: "#DCD2BA" },
    image: "/images/showcase-cotton-poplin.jpg",
  },
  {
    id: "sw-indigo-twill",
    title: "Indigo Twill",
    note: "Deep cast, clean surface",
    weave: "3/1 twill",
    pattern: "twill",
    palette: { base: "#2C3E52", warp: "#3B5168", weft: "#1E2B3A" },
    image: "/images/showcase-indigo-twill.jpg",
  },
  {
    id: "sw-linen-basket",
    title: "Flax Linen",
    note: "Open, dry, textured",
    weave: "Basket weave",
    pattern: "basket",
    palette: { base: "#DFD0AF", warp: "#EDDFC0", weft: "#CBB78D" },
    image: "/images/showcase-flax-linen.jpg",
  },
  {
    id: "sw-jersey",
    title: "Compact Jersey",
    note: "Stable, soft, uniform",
    weave: "Single knit",
    pattern: "knit",
    palette: { base: "#BFB9AA", warp: "#D0CBBD", weft: "#A49C8B" },
    image: "/images/showcase-compact-jersey.jpg",
  },
  {
    id: "sw-herringbone",
    title: "Wool-Blend Herringbone",
    note: "Structured tailoring face · future capability",
    weave: "Herringbone",
    pattern: "herringbone",
    palette: { base: "#8E8474", warp: "#A29784", weft: "#776D5D" },
    image: "/images/showcase-herringbone.jpg",
  },
  {
    id: "sw-sage-plain",
    title: "Recycled Blend",
    note: "Melange hand, matte finish",
    weave: "Plain weave",
    pattern: "plain",
    palette: { base: "#A3AD93", warp: "#B7BFa6", weft: "#8B957A" },
    image: "/images/showcase-recycled-blend.jpg",
  },
];
