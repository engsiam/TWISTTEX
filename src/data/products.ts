import type { FabricCategory, ShowcaseSwatch } from "../types";

/**
 * Buyer-facing sourcing index with three top-level cards and scannable tags.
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
    aspect: "aspect-[16/10] min-h-[21rem]",
    tags: [
      "Basic",
      "Twill",
      "Denim",
      "Satin",
      "Smooth",
      "Lightweight / Fashion",
      "Heavy / Utility",
      "Linen",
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
    aspect: "min-h-[28rem] aspect-[4/5] lg:aspect-auto lg:min-h-0 lg:h-full",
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
    id: "other",
    title: "03 — Other",
    description:
      "Explore premium cotton, functional performance and fancy fabrics, with wool and animal fibre ranges planned for the future.",
    pattern: "basket",
    palette: { base: "#6D6A5D", warp: "#898675", weft: "#565448" },
    span: "sm:col-span-2 lg:col-span-12",
    aspect: "min-h-[24rem] sm:aspect-[16/7] sm:min-h-[22rem] lg:aspect-[16/5] lg:min-h-0",
    tags: [
      "Premium / Special Cotton",
      "FUNCTIONAL FABRICs/ Performance (Protection & outdoor)",
      "Fancy Fabrics",
    ],
    futureTags: [
      "WOOL, WOOL BLENDS & ANIMAL FIBRE FABRICS",
    ],
  },
];

/** Accordion content opened from the fabric category cards. */
export const fabricDetailLists: import("../types").FabricDetailList[] = [
  {
    id: "woven-details",
    title: "Woven fabrics",
    groups: [
      { title: "Basic", items: ["Poplin", "Plain Weave", "Broadcloth", "Cambric", "Lawn", "Voile", "Muslin", "Calico"] },
      { title: "Twill", items: ["Twill", "Gabardine", "Drill", "Chino", "Herringbone", "Broken Twill"] },
      { title: "Denim", items: ["Rigid", "Stretch", "Comfort", "Raw", "Ecru", "Black", "Colored", "Recycled"] },
      { title: "Satin", items: ["Satin", "Sateen", "Charmeuse", "Duchess Satin"] },
      { title: "Smooth", items: ["Dobby", "Jacquard", "Seersucker", "Slub", "Crepe", "Ottoman", "Corduroy", "Ribbed"] },
      { title: "Lightweight / Fashion", items: ["Chiffon", "Georgette", "Organza", "Taffeta"] },
      { title: "Heavy / Utility", items: ["Canvas", "Duck", "Oxford", "Ripstop", "Workwear"] },
      { title: "Linen", items: ["100%", "L/C", "L/V", "L/R", "L/P", "Hemp", "H/C", "Ramie", "Flax blends", "Lyocell / TENCEL™", "Modal", "Acrylic", "Rayon", "Cupro", "Bamboo Viscose", "Acetate", "Nylon Spandex", "Recycled Nylon", "Nylon Woven", "Taslan", "Ripstop"] },
    ],
  },
  {
    id: "knit-details",
    title: "Knitted fabrics",
    groups: [
      { title: "Single Jersey", items: ["Cotton", "Slub", "Compact", "Stretch", "Melange"] },
      { title: "Double Knits", items: ["Interlock", "Ponte", "Double Knit", "Scuba"] },
      { title: "Rib Knits", items: ["1×1 Rib", "2×2 Rib", "3×3 Rib", "Fine Rib", "Heavy Rib"] },
      { title: "Piqué", items: ["Basic", "Honeycomb", "Stretch"] },
      { title: "Fleece", items: ["2-End", "3-End", "Brushed", "Unbrushed"] },
      { title: "Terry", items: ["French Terry", "Loopback", "Towelling", "Jacquard"] },
      { title: "Mesh / Performance", items: ["Mesh", "Birdseye", "Spacer", "Power Mesh", "Sports Mesh"] },
      { title: "Fashion", items: ["Jacquard", "Pointelle", "Waffle", "Ottoman Knit", "Bouclé Knit", "Lyocell / TENCEL™", "Modal", "Acrylic", "Rayon", "Cupro", "Bamboo Viscose", "Acetate", "Nylon Spandex", "Recycled Nylon", "Nylon Knit"] },
    ],
  },
  {
    id: "other-details",
    title: "Other fabric ranges",
    groups: [
      { title: "Premium / Special Cotton", items: ["Combed", "Compact", "Mercerized", "Slub", "Pima Cotton", "Supima Cotton", "Organic", "Egyptian"] },
      { title: "FUNCTIONAL FABRICs/ Performance (Protection & outdoor)", items: ["Moisture Wicking", "Quick Dry", "Breathable", "Stretch", "4-Way Stretch", "Anti-Odor", "Antibacterial", "UV Protection", "Waterproof", "Water Repellent", "Windproof", "Flame Resistant", "Anti-Static", "Abrasion Resistant", "Cut Resistant", "Softshell", "Hardshell", "Membrane Fabric", "Bonded Fabric", "Laminated Fabric", "Insulated Fabric"] },
      { title: "Fancy Fabrics", items: ["Embroidery Base", "Metallic", "Sequin", "Lurex", "Bouclé", "Chenille", "Burnout"] },
      {
        title: "WOOL, WOOL BLENDS & ANIMAL FIBRE FABRICS",
        items: ["Wool Suiting", "Wool Twill", "Wool Melton", "Wool Flannel", "Wool Crepe", "Wool Jacquard", "Wool/PolyesteR", "Wool/Viscose", "Wool/Nylon", "Wool/Cashmere", "Cashmere", "Alpaca", "Mohair", "Silk", "Silk Blend"],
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
