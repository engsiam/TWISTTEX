import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { SwatchVisual } from "../ui/SwatchVisual";
import { fadeUp, VIEWPORT } from "../../lib/motion";
import { fabricDetailLists } from "../../data/products";
import { cn } from "../../lib/utils";
import { useSiteContent } from "../../features/content/SiteContentProvider";

function Tag({ label, soon }: { label: string; soon?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide",
        soon
          ? "border border-dashed border-paper/40 text-paper/70"
          : "bg-paper/15 text-paper backdrop-blur-sm"
      )}
    >
      {label}
      {soon && (
        <span className="rounded-full bg-paper/20 px-1.5 py-px text-[9px] font-bold uppercase tracking-widest">
          Soon
        </span>
      )}
    </span>
  );
}

export function FabricCategoriesSection() {
  const { content } = useSiteContent();

  return (
    <section
      id="fabrics"
      className="bg-parchment py-24 sm:py-32"
      aria-labelledby="fabrics-heading"
    >
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            label="Fabric Categories"
            title={
              <span id="fabrics-heading">
                Explore the <span className="italic text-clay">materials</span> we source
              </span>
            }
            className="max-w-2xl"
          />
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="max-w-sm text-sm leading-relaxed text-ink/65 lg:pb-2 lg:text-right"
          >
            Nine sourcing lines, one standard. Every construction is developed and
            approved against a reference before bulk production begins.
          </motion.p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:auto-rows-fr lg:grid-cols-12 lg:gap-6">
          {content.fabricCategories.map((category) => {
            const isCompact = category.id === "custom";
            return (
              <motion.article
                key={category.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className={cn(
                  "group relative overflow-hidden rounded-xl shadow-card",
                  category.span,
                  category.aspect
                )}
              >
                <SwatchVisual
                  pattern={category.pattern}
                  palette={category.palette}
                  className="absolute inset-0 h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
                />

                {category.badge && (
                  <span className="absolute top-4 left-4 rounded-full bg-paper/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-ink shadow-panel">
                    {category.badge}
                  </span>
                )}

                <div className="absolute top-4 right-4 flex size-10 translate-y-1 items-center justify-center rounded-full bg-paper/95 text-ink opacity-0 shadow-panel transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="size-4" strokeWidth={2} />
                </div>

                <div
                  className={cn(
                    "relative flex h-full flex-col justify-end p-6 sm:p-7",
                    isCompact ? "min-h-44" : "min-h-44"
                  )}
                >
                  <h3 className="font-display text-2xl font-medium text-paper sm:text-[1.65rem]">
                    {category.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-paper/85">
                    {category.description}
                  </p>
                  {(category.tags.length > 0 ||
                    (category.futureTags ?? []).length > 0) && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {category.tags.map((tag) => (
                        <Tag key={tag} label={tag} />
                      ))}
                      {(category.futureTags ?? []).map((tag) => (
                        <Tag key={tag} label={tag} soon />
                      ))}
                    </div>
                  )}
                  {category.certifications && (
                    <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Certifications supported">
                      {category.certifications.map((cert) => (
                        <span
                          key={cert}
                          className="rounded border border-paper/30 bg-night/40 px-2 py-0.5 text-[10px] font-bold tracking-wider text-paper/90 backdrop-blur-sm"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        <section aria-labelledby="fabric-breakdown-heading" className="mt-14 border-t border-ink/15 pt-8">
          <div className="max-w-2xl">
            <h3 id="fabric-breakdown-heading" className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
              Full fabric breakdown
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">
              Explore constructions, finishes and fibre options by range. Wool and animal-fibre fabrics are future capability, not current offer.
            </p>
          </div>

          <div className="mt-6 divide-y divide-ink/15 border-y border-ink/15">
            {fabricDetailLists.map((list) => (
              <details key={list.id} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-1 font-display text-lg font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay">
                  <span>{list.title}</span>
                  <ChevronDown aria-hidden="true" className="size-5 shrink-0 text-clay transition-transform group-open:rotate-180" />
                </summary>
                <div className="grid gap-x-8 gap-y-6 pb-2 pt-5 sm:grid-cols-2 lg:grid-cols-3">
                  {list.groups.map((group) => (
                    <div key={group.title}>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-clay-deep">
                          {group.title}
                        </h4>
                        {"future" in group && group.future && (
                          <span className="rounded-full border border-dashed border-clay/50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-clay-deep">
                            Future
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-ink/70">
                        {group.items.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </section>
      </Container>
    </section>
  );
}
