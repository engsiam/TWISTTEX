import { useState } from "react";
import { Check } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { SectionLabel } from "../ui/SectionLabel";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import { EditableImage } from "../ui/EditableImage";
import { Parallax } from "../ui/Parallax";
import { qualityPractices } from "../../data/capabilities";
import type { CertificationMark } from "../../data/trade";
import { useSiteContent } from "../../features/content/SiteContentProvider";

const inspectionChecklist = [
  "Construction & weight vs. approved standard",
  "Shade continuity across rolls and lots",
  "Weaving / knitting defects, 4-point method",
  "Width, handfeel and finish conformity",
];

function CertificationLogo({ mark }: { mark: CertificationMark }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!mark.logoSrc || imageFailed) return null;

  return (
    <img
      src={mark.logoSrc}
      alt=""
      aria-hidden="true"
      loading="lazy"
      onError={() => setImageFailed(true)}
      width={64}
      height={64}
      className="size-11 object-contain sm:size-16"
    />
  );
}

export function QualitySection() {
  const { content } = useSiteContent();
  return (
    <section
      id="quality"
      className="bg-paper py-14 sm:py-24 lg:py-32"
      aria-labelledby="quality-heading"
    >
      <Container>
        <div className="grid items-start gap-10 sm:gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading
              label="Quality & Compliance"
              title={
                <span id="quality-heading">
                  Trust is a <span className="italic text-clay">procedure</span>, not a promise
                </span>
              }
              lead="Buyer uncertainty is reduced by evidence. Every stage of our supply chain carries defined checkpoints — and the documentation to prove them."
            />

            <RevealGroup className="mt-8 space-y-5 sm:mt-10 sm:space-y-7">
              {qualityPractices.map((practice) => (
                <RevealItem key={practice.id} className="flex gap-4">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-clay/10">
                    <Check className="size-4 text-clay" strokeWidth={2.5} />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold tracking-wide">{practice.title}</h3>
                    <p className="mt-1 max-w-md leading-relaxed text-ink/65">
                      {practice.description}
                    </p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <div className="lg:col-span-6">
            <RevealGroup className="relative lg:pl-8">
              <RevealItem className="overflow-hidden rounded-xl shadow-card">
                <Parallax distance={60}>
                  <figure>
                    {/* Real-photo slot: /public/images/mill-greige-rolls.jpg (client to share) */}
                    <EditableImage
                      src="/images/mill-greige-rolls.jpg"
                      alt="Greige fabric rolls at a partner mill"
                      pattern="plain"
                      palette={{ base: "#D8CFB8", warp: "#E4DBC4", weft: "#C2B498" }}
                      className="aspect-[5/4] w-full rounded-xl"
                    />
                    <figcaption className="bg-night-raised px-5 py-3 text-xs leading-relaxed text-mist">
                      Mill greige stock — real partner-mill photos replace this slot when shared.
                    </figcaption>
                  </figure>
                </Parallax>
              </RevealItem>

              <RevealItem className="relative z-10 -mt-10 ml-auto w-[88%] sm:-mt-14 sm:w-[78%]">
                <div className="rounded-xl border border-ink/10 bg-white p-5 shadow-panel sm:p-7">
                  <div className="flex items-center justify-between gap-4 border-b border-ink/10 pb-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink">
                      Inspection Checklist
                    </p>
                    <span className="rounded-full bg-parchment px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-clay-deep">
                      Sample
                    </span>
                  </div>
                  <ul className="mt-4 space-y-3.5">
                    {inspectionChecklist.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-ink/75">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-night text-paper">
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center justify-between border-t border-dashed border-ink/15 pt-4">
                    <p className="text-xs font-semibold text-ink/60">
                      Result recorded before release
                    </p>
                    <p className="font-display text-lg italic text-clay">Pass</p>
                  </div>
                </div>
              </RevealItem>
            </RevealGroup>
          </div>
        </div>
      </Container>

      {/* Full-width certification showcase */}
      <div className="border-t border-ink/10 bg-parchment/55 py-10 sm:py-20">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <div>
              <SectionLabel>Compliance</SectionLabel>
              <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                Certification marks
              </h3>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-ink/60 sm:text-right">
              Documentation and test reports are available on request for each programme.
            </p>
          </div>

          <RevealGroup className="mt-6 grid w-full grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {content.certifications.map((mark) => (
              <RevealItem
                key={mark.id}
                className="certification-logo-tile flex min-h-24 flex-col items-center justify-center rounded-xl border border-ink/10 bg-white px-3 py-3 text-center shadow-sm sm:min-h-36 sm:px-5 sm:py-4"
              >
                <div className="certification-logo-art flex h-12 w-full items-center justify-center sm:h-[4.5rem]">
                  <CertificationLogo mark={mark} />
                </div>
                <span className="mt-2 text-[11px] font-semibold leading-snug text-ink/65">
                  {mark.name}
                </span>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </div>
    </section>
  );
}
