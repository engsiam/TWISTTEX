import { Fragment } from "react";
import {
  ArrowRight,
  Building2,
  Container as ContainerIcon,
  CreditCard,
  Factory,
  Truck,
} from "lucide-react";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import { GlobalReachCard } from "./GlobalReachSection";
import {
  orderMinimums,
  orderMinimumUnits,
} from "../../data/trade";
import { useSiteContent } from "../../features/content/SiteContentProvider";

const routeIcons = [Factory, ContainerIcon, Truck];

export function TradeSection() {
  const { content } = useSiteContent();

  return (
    <section
      id="trade"
      className="bg-paper section-padding"
      aria-labelledby="trade-heading"
    >
      <Container>
        <SectionHeading
          label="Buyers & Trade"
          title={
            <span id="trade-heading">
              Trusted lanes, <span className="italic text-clay">clear terms</span>
            </span>
          }
          lead="Who we serve, how goods move, and how payment works — stated plainly."
          className="max-w-2xl"
        />

        <RevealGroup className="mt-14 grid gap-5 max-sm:mt-8 max-sm:gap-4">
          <RevealItem className="rounded-xl border border-ink/10 bg-white p-7 shadow-card sm:p-8 max-sm:p-5">
            <span className="flex size-10 items-center justify-center rounded-full bg-night text-paper">
              <Building2 className="size-4.5" strokeWidth={1.75} />
            </span>
            <h3 className="mt-5 font-display text-2xl font-medium tracking-tight max-sm:mt-4">
              Buyer programmes
            </h3>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-ink/45">
              New & current buyers
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5 max-sm:mt-4 max-sm:gap-2">
              {content.buyers.map((buyer, index) => (
                <li
                  key={`${buyer.name}-${index}`}
                  className={`buyer-logo-tile flex min-h-32 min-w-0 flex-col items-center justify-center rounded-lg border border-ink/10 bg-parchment/45 px-3 py-3 text-center shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-clay/35 hover:shadow-card max-sm:min-h-24 max-sm:px-2 max-sm:py-2.5 ${content.buyers.length % 3 === 1 && index === content.buyers.length - 1 ? "sm:col-start-2 xl:col-start-auto" : ""}`}
                >
                  {buyer.logoSrc && (
                    <img
                      src={buyer.logoSrc}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      width={80}
                      height={80}
                      className="buyer-logo-art size-16 object-contain sm:size-20 max-sm:size-12"
                    />
                  )}
                  {/* <span className={`${buyer.logoSrc ? "mt-2" : ""} max-w-full text-xs font-semibold leading-snug text-ink`}>
                    {buyer.name}
                  </span> */}
                  {buyer.market && (
                    <span className="mt-1 text-xs font-medium leading-tight text-ink sm:text-sm">
                      {buyer.market}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            {content.testimonials.some((testimonial) => testimonial.quote.trim()) && (
              <div className="mt-7 border-t border-ink/10 pt-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-clay">
                  Buyer notes
                </p>
                <div className="mt-3 grid gap-3">
                  {content.testimonials.filter((testimonial) => testimonial.quote.trim()).map((testimonial) => (
                    <figure key={testimonial.id} className="rounded-lg bg-parchment px-4 py-3">
                      <blockquote className="font-display text-base leading-relaxed text-ink/85">
                        “{testimonial.quote}”
                      </blockquote>
                      {(testimonial.name || testimonial.company || testimonial.role) && (
                        <figcaption className="mt-2 text-xs font-semibold text-ink/60">
                          {[testimonial.name, testimonial.role, testimonial.company].filter(Boolean).join(" · ")}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </RevealItem>

          <GlobalReachCard />

          <RevealItem className="rounded-xl border border-ink/10 bg-white p-7 shadow-card sm:p-8 max-sm:p-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="flex size-10 items-center justify-center rounded-full bg-night text-paper">
                  <ContainerIcon className="size-4.5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 font-display text-2xl font-medium tracking-tight max-sm:mt-4">
                  Logistics, step by step
                </h3>
              </div>
              <p className="text-sm font-semibold text-ink/55">
                China <span className="px-1 text-clay">→</span> Hong Kong{" "}
                <span className="px-1 text-clay">→</span> Bangladesh
              </p>
            </div>

            <div
              role="list"
              aria-label="Three-stage supply route"
              className="mt-7 grid grid-cols-2 gap-3 sm:mt-7 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-stretch sm:gap-2 max-sm:mt-5 max-sm:gap-2.5"
            >
              {content.logisticsRoute.map((stage, index) => {
                const StageIcon = routeIcons[index % routeIcons.length] ?? Truck;
                return (
                  <Fragment key={stage.id}>
                    <div
                      role="listitem"
                      className={`min-w-0 rounded-lg border border-ink/10 bg-parchment/70 p-4 sm:p-3 lg:p-4 max-sm:p-3${index === content.logisticsRoute.length - 1 ? " max-sm:col-span-2" : ""}`}
                    >
                      <div className="flex items-center gap-2 text-clay">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white max-sm:size-8">
                          <StageIcon className="size-4 max-sm:size-3.5" strokeWidth={1.8} />
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/45">
                          Stage {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="mt-3 text-xs font-bold tracking-wide text-clay max-sm:mt-2 max-sm:text-[10px]">
                        {stage.location}
                      </p>
                      <h4 className="mt-1 text-sm font-bold text-ink max-sm:text-[13px] max-sm:leading-snug">
                        {stage.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-ink/65 max-sm:mt-1 max-sm:text-[11px] max-sm:leading-snug">
                        {stage.description}
                      </p>
                    </div>
                    {index < content.logisticsRoute.length - 1 && (
                      <span
                        key={`${stage.id}-connector`}
                        aria-hidden="true"
                        className="mx-auto flex items-center justify-center text-clay max-sm:hidden sm:mx-0"
                      >
                        <ArrowRight className="size-4 rotate-90 sm:rotate-0" />
                      </span>
                    )}
                  </Fragment>
                );
              })}
            </div>
          </RevealItem>

          <RevealItem className="rounded-xl border border-ink/10 bg-night p-7 text-paper shadow-card sm:p-8 max-sm:p-5">
            <div className="flex flex-col gap-8 md:flex-row md:gap-12 max-sm:gap-6">
              <div className="md:max-w-xs">
                <span className="flex size-10 items-center justify-center rounded-full bg-paper/10 text-clay-soft">
                  <CreditCard className="size-4.5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 font-display text-2xl font-medium tracking-tight max-sm:mt-4">
                  Payment, stated clearly
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  Methods and terms are agreed for each order.
                </p>
              </div>

              <div className="flex flex-1 items-center">
                <div className="w-full rounded-lg border border-paper/15 bg-paper/[0.06] p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-clay-soft">
                    Payment arrangements
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-mist">
                    Payment methods and terms are confirmed with each buyer programme before an order is placed.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-paper/15 pt-6 max-sm:mt-6 max-sm:pt-5">
              <div className="grid gap-5 sm:grid-cols-[1fr_2fr] sm:items-start max-sm:gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-clay-soft">
                    Order quantities
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    Minimums are confirmed for each fabric and colour.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {orderMinimums.map((minimum) => (
                    <div
                      key={minimum.id}
                      className="rounded-lg border border-paper/15 bg-paper/5 px-4 py-3 max-sm:px-3.5 max-sm:py-2.5"
                    >
                      <p className="font-display text-xl font-semibold text-paper">
                        {minimum.acronym}
                      </p>
                      <p className="mt-1 text-xs text-mist">{minimum.label}</p>
                      <p className="mt-2 text-xs font-semibold text-clay-soft">
                        Units: {orderMinimumUnits.join(" or ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-lg border border-paper/15 bg-paper/[0.04] p-4 sm:p-5 max-sm:mt-4 max-sm:p-3.5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-clay-soft">
                      Sample label from the review
                    </p>
                    <h4 className="mt-1.5 font-display text-lg font-medium text-paper">
                      {content.sampleMinimumReference.article}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-mist">
                      {content.sampleMinimumReference.composition} · {content.sampleMinimumReference.construction} · {content.sampleMinimumReference.weight} · {content.sampleMinimumReference.finish}
                    </p>
                  </div>
                  <dl className="grid shrink-0 grid-cols-2 gap-3 sm:min-w-44">
                    <div className="rounded-md border border-paper/10 px-3 py-2">
                      <dt className="text-[10px] font-bold uppercase tracking-wider text-mist/70">MCQ</dt>
                      <dd className="mt-0.5 font-display text-lg font-semibold text-paper">{content.sampleMinimumReference.mcq}</dd>
                    </div>
                    <div className="rounded-md border border-paper/10 px-3 py-2">
                      <dt className="text-[10px] font-bold uppercase tracking-wider text-mist/70">MOQ</dt>
                      <dd className="mt-0.5 font-display text-lg font-semibold text-paper">{content.sampleMinimumReference.moq}</dd>
                    </div>
                  </dl>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-mist/70">
                  Sample article only, not a general minimum. {content.sampleMinimumReference.unitNote}
                </p>
              </div>
            </div>
          </RevealItem>
        </RevealGroup>
      </Container>
    </section>
  );
}
