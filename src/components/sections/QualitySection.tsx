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
      onError={() => setImageFailed(true)}
      width={64}
      height={64}
      className="size-14 object-contain sm:size-16 max-sm:size-11"
    />
  );
}

export function QualitySection() {
  const { content } = useSiteContent();
  return (
    <section
      id="quality"
      className="bg-paper"
      aria-labelledby="quality-heading"
    >
      <Container className="section-padding">
        <div className="grid items-start gap-16 lg:grid-cols-12 lg:gap-12 max-sm:gap-10">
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

            <RevealGroup className="mt-10 space-y-7 max-sm:mt-8 max-sm:grid max-sm:grid-cols-2 max-sm:gap-3 max-sm:space-y-0">
              {qualityPractices.map((practice) => (
                <RevealItem
                  key={practice.id}
                  className="flex gap-4 max-sm:h-full max-sm:flex-col max-sm:items-start max-sm:gap-2 max-sm:rounded-lg max-sm:border max-sm:border-ink/10 max-sm:bg-white/70 max-sm:p-3.5 max-sm:shadow-sm max-sm:hover:border-clay/30"
                >
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-clay/10 max-sm:mt-0 max-sm:size-6">
                    <Check className="size-4 text-clay max-sm:size-3.5" strokeWidth={2.5} />
                  </span>
                  <div className="min-w-0 max-sm:w-full">
                    <h3 className="text-sm font-bold tracking-wide max-sm:text-[13px] max-sm:leading-snug">
                      {practice.title}
                    </h3>
                    <p className="mt-1 max-w-md leading-relaxed text-ink/65 max-sm:w-full max-sm:max-w-none max-sm:text-[11px] max-sm:leading-snug">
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
                <Parallax distance={0}>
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

              <RevealItem className="relative mt-4 ml-auto w-[88%] sm:w-[78%]">
                <div className="rounded-xl border border-ink/10 bg-white p-6 shadow-panel sm:p-7 max-sm:p-5">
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
      <div className="border-t border-ink/10 bg-parchment/55 section-padding">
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

          <div className="marquee-fade relative mt-8 w-full overflow-hidden max-sm:mt-6" aria-label="Certification marks">
            <div className="certification-marquee flex w-max">
              {[0, 1, 2].map((copy) => (
                <div
                  key={copy}
                  className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4"
                  aria-hidden={copy > 0}
                >
                  {content.certifications.map((mark) => (
                    <div
                      key={`${copy}-${mark.id}`}
                      className="certification-logo-tile flex min-h-32 w-36 shrink-0 flex-col items-center justify-center rounded-xl border border-ink/10 bg-white px-3 py-4 text-center shadow-sm sm:w-52 sm:min-h-36 sm:px-5 max-sm:w-32 max-sm:min-h-24 max-sm:py-3"
                    >
                      <div className="certification-logo-art flex h-16 w-full items-center justify-center sm:h-[4.5rem] max-sm:h-12">
                        <CertificationLogo mark={mark} />
                      </div>
                      <span className="mt-2 text-[11px] font-semibold leading-snug text-ink/65">
                        {mark.name}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
