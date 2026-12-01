/**
 * Trade data — buyers, sourcing, logistics, payments.
 * Everything here is editable in one place. Placeholders are marked
 * so the client can replace them when details arrive.
 */

export interface Buyer {
  name: string;
  market: string;
  logoSrc?: string;
}

export interface CertificationMark {
  id: string;
  name: string;
  logoSrc?: string;
}

export interface LogisticsStage {
  id: string;
  location: string;
  shortLabel: string;
  title: string;
  description: string;
  globePosition: { left: string; top: string };
}

export interface SourcingRegion {
  id: string;
  name: string;
  left: number;
  top: number;
  /** Real-world position used by the globe projection. */
  lat?: number;
  lon?: number;
}

export interface SampleMinimumReference {
  article: string;
  composition: string;
  construction: string;
  weight: string;
  finish: string;
  mcq: string;
  moq: string;
  unitNote: string;
}

export const buyers: Buyer[] = [
  { name: "OVS", market: "Italy", logoSrc: "/images/buyer-logos/OVS.png" },
  { name: "REDCATS (Full-Beauty Brands)", market: "USA", logoSrc: "/images/buyer-logos/REDCATS.png" },
  { name: "M & S", market: "London", logoSrc: "/images/buyer-logos/MS.png" },
  { name: "KIK", market: "Germany", logoSrc: "/images/buyer-logos/KIK.png" },
  { name: "LINDEX", market: "Sweden", logoSrc: "/images/buyer-logos/LINDEX.png" },
  { name: "La Redoute", market: "France", logoSrc: "/images/buyer-logos/La-Redoute.png" },
  { name: "ELLOS", market: "Sweden", logoSrc: "/images/buyer-logos/ELLOS.png" },
  { name: "EMPAIR STORE", market: "—", logoSrc: "/images/buyer-logos/EMPAIR-STORE.png" },
  { name: "A.M London", market: "London", logoSrc: "/images/buyer-logos/AM-London.png" },
  { name: "JD Williams", market: "London", logoSrc: "/images/buyer-logos/JD-Williams.png" },
];

/** Mill regions — client to confirm exact provinces. */
export const sourcingOrigins = {
  headline: "Fabric sourced from mill regions across China",
  note: "Indicative points only. Exact provinces and mill locations are confirmed for each programme.",
  regions: [
    { id: "jiangsu", name: "Jiangsu", left: 68, top: 39, lat: 33, lon: 119 },
    { id: "zhejiang", name: "Zhejiang", left: 71, top: 49, lat: 29, lon: 120 },
    { id: "guangdong", name: "Guangdong", left: 65, top: 66, lat: 23, lon: 113 },
    { id: "shandong", name: "Shandong", left: 72, top: 31, lat: 36, lon: 118 },
  ] satisfies SourcingRegion[],
  regionsPending: true,
};

/** HK logistics partner — intentionally minimal until client shares details. */
export const logisticsPartner = {
  headline: "Hong Kong logistics coordination",
  note: "Consolidation and shipment scheduling via our HK logistics partner. Details shared on request — limited info for now.",
};

export const logisticsRoute: LogisticsStage[] = [
  {
    id: "china",
    location: "Mainland China",
    shortLabel: "China",
    title: "Sourcing & mill inspection",
    description:
      "Direct mill sourcing, pre-shipment quality inspection and inland consolidation.",
    globePosition: { left: "65%", top: "39%" },
  },
  {
    id: "hong-kong",
    location: "Hong Kong",
    shortLabel: "Hong Kong",
    title: "Control hub",
    description:
      "Trade documents and cargo consolidation are coordinated here, with air or sea carriage arranged through forwarding partners.",
    globePosition: { left: "75%", top: "53%" },
  },
  {
    id: "bangladesh",
    location: "Bangladesh",
    shortLabel: "Bangladesh",
    title: "Port clearance & delivery",
    description:
      "Port clearance and bonded handling, followed by delivery to factories in Chattogram, Dhaka, Gazipur or Narayanganj.",
    globePosition: { left: "61%", top: "61%" },
  },
];

export const orderMinimums = [
  { id: "moq", acronym: "MOQ", label: "Minimum order quantity" },
  { id: "mcq", acronym: "MCQ", label: "Minimum colour quantity" },
] as const;

export const orderMinimumUnits = ["kg", "yards"] as const;

/** Values read from the sample fabric label in the review PDF; not a general minimum. */
export const sampleMinimumReference: SampleMinimumReference = {
  article: "Poly 300T Taffeta Ripstop Cire",
  composition: "100% polyester",
  construction: "30D × 30D",
  weight: "50 GSM",
  finish: "PD + Cire back",
  mcq: "1,000",
  moq: "3,000",
  unitNote: "MCQ and MOQ can be stated in kilograms (kg) or yards, depending on the fabric.",
};

// Add or remove marks here; logoSrc points to the official asset in /public.
export const certifications: CertificationMark[] = [
  { id: "gots", name: "GOTS", logoSrc: "/images/company-logos/GOTS.png" },
  { id: "grs", name: "GRS", logoSrc: "/images/company-logos/GRS.png" },
  { id: "rcs", name: "RCS", logoSrc: "/images/company-logos/RCS.png" },
  { id: "ocs", name: "OCS", logoSrc: "/images/company-logos/OCS.png" },
  { id: "oeko-tex", name: "OEKO-TEX®", logoSrc: "/images/company-logos/OEKO-TEX.png" },
  { id: "fsc", name: "FSC", logoSrc: "/images/company-logos/FSC.png" },
  { id: "better-cotton", name: "Better Cotton", logoSrc: "/images/company-logos/BCI-Better-Cotton.png" },
  { id: "bluesign", name: "bluesign®", logoSrc: "/images/company-logos/Bluesign.png" },
  { id: "teflon", name: "Teflon™", logoSrc: "/images/company-logos/Teflon.png" },
];
