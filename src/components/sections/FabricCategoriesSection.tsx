import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { FabricCategory } from "../../types";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { SwatchVisual } from "../ui/SwatchVisual";
import { fabricCategories as defaultFabricCategories, fabricDetailLists } from "../../data/products";
import { fadeUp, VIEWPORT } from "../../lib/motion";
import { cn } from "../../lib/utils";
import { useSiteContent } from "../../features/content/SiteContentProvider";
import { FabricCategoryDialog } from "./FabricCategoryDialog";

type FabricDetailsId = "woven-details" | "knit-details" | "other-details";

const fabricCardDetails: Record<string, { id: FabricDetailsId; label: string } | undefined> = {
  woven: { id: "woven-details", label: "woven fabric categories" },
  knit: { id: "knit-details", label: "knitted fabric categories" },
  other: { id: "other-details", label: "other fabric categories" },
};

function Tag({ label, soon }: { label: string; soon?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex max-w-full items-center gap-1.5 whitespace-normal break-words rounded-full px-3 py-1 text-center text-[11px] font-semibold tracking-wide",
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
  const [openFabricDetails, setOpenFabricDetails] = useState<FabricDetailsId | null>(null);
  const closeFabricDetails = useCallback(() => setOpenFabricDetails(null), []);
  const displayedCategories = (["woven", "knit", "other"] as const)
    .map((id) =>
      content.fabricCategories.find((category) => category.id === id) ??
      defaultFabricCategories.find((category) => category.id === id)
    )
    .filter((category): category is FabricCategory => Boolean(category));

  return (
    <section
      id="fabrics"
      className="bg-parchment py-24 sm:py-32 max-sm:py-14"
      aria-labelledby="fabrics-heading"
    >
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between max-sm:gap-5">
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
            className="max-w-sm text-sm leading-relaxed text-ink/65 lg:pb-2 lg:text-right max-sm:text-[13px]"
          >
            Woven and knitted fabrics, alongside specialist ranges. Every construction is developed and
            approved against a reference before bulk production begins.
            <span className="mt-2 block text-ink/45">Select “See more” on a category to open its full fabric list.</span>
          </motion.p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:auto-rows-fr lg:grid-cols-12 lg:gap-6 max-sm:mt-8 max-sm:grid-cols-2 max-sm:gap-3">
          {displayedCategories.map((category) => {
            const cardDetails = fabricCardDetails[category.id];
            const detailList = cardDetails
              ? fabricDetailLists.find((list) => list.id === cardDetails.id)
              : undefined;
            const detailGroups = category.id === "woven"
              ? fabricDetailLists.find((list) => list.id === "woven-details")?.groups
              : category.id === "other"
                ? fabricDetailLists.find((list) => list.id === "other-details")?.groups
                : undefined;
            const tags = detailGroups
              ? detailGroups.filter((group) => !group.future).map((group) => group.title)
              : category.tags;
            const futureTags = detailGroups
              ? detailGroups.filter((group) => group.future).map((group) => group.title)
              : category.futureTags ?? [];
            return (
              <motion.article
                key={category.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className={cn(
                  "group relative min-w-0 overflow-hidden rounded-xl shadow-card max-sm:aspect-auto max-sm:min-h-[11.5rem]",
                  category.id === "other" && "max-sm:col-span-2",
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

                <div className="absolute top-4 right-4 flex size-10 translate-y-1 items-center justify-center rounded-full bg-paper/95 text-ink opacity-0 shadow-panel transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 max-sm:hidden">
                  <ArrowUpRight className="size-4" strokeWidth={2} />
                </div>

                <div
                  className={cn(
                    "relative flex h-full min-h-44 flex-col justify-end p-6 sm:p-7 max-sm:min-h-0 max-sm:p-4"
                  )}
                >
                  <h3 className="font-display text-2xl font-medium text-paper sm:text-[1.65rem] max-sm:text-lg max-sm:leading-tight">
                    {category.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-paper/85 max-sm:mt-1.5 max-sm:line-clamp-3 max-sm:text-[11px] max-sm:leading-snug max-sm:text-paper/80">
                    {category.description}
                  </p>
                  {(tags.length > 0 || futureTags.length > 0) && (
                    <div className="mt-4 flex flex-wrap gap-2 max-sm:hidden">
                      {tags.map((tag) => (
                        <Tag key={tag} label={tag} />
                      ))}
                      {futureTags.map((tag) => (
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

                  {cardDetails && (
                    <span
                      aria-hidden="true"
                      className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-paper/45 bg-night/35 px-4 py-2 text-xs font-semibold tracking-wide text-paper backdrop-blur-md transition-colors duration-300 group-hover:border-paper group-hover:bg-paper group-hover:text-ink group-focus-within:border-paper group-focus-within:bg-paper group-focus-within:text-ink max-sm:mt-3 max-sm:gap-1.5 max-sm:px-3 max-sm:py-1.5 max-sm:text-[10px]"
                    >
                      See more
                      {detailList && (
                        <span className="border-l border-paper/40 pl-2 text-[11px] font-medium opacity-80 group-hover:border-ink/25 max-sm:hidden">
                          {detailList.groups.length} ranges
                        </span>
                      )}
                      <ArrowUpRight className="size-3.5 max-sm:size-3" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                  )}
                </div>

                {cardDetails && (
                  <button
                    type="button"
                    aria-label={`See more — ${cardDetails.label}`}
                    aria-haspopup="dialog"
                    aria-expanded={openFabricDetails === cardDetails.id}
                    onClick={() => setOpenFabricDetails(cardDetails.id)}
                    className="absolute inset-0 z-10 cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay"
                  />
                )}
              </motion.article>
            );
          })}
        </div>

      </Container>

      <AnimatePresence>
        {openFabricDetails && (
          <FabricCategoryDialog
            key={openFabricDetails}
            categoryId={openFabricDetails}
            onClose={closeFabricDetails}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
