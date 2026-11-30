import { motion } from "framer-motion";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { fadeUp, VIEWPORT } from "../../lib/motion";
import { whyPoints } from "../../data/capabilities";

export function WhyTwisttexSection() {
  return (
    <section
      id="why-twisttex"
      className="bg-paper py-24 sm:py-32 max-sm:py-14"
      aria-labelledby="why-heading"
    >
      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10 max-sm:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                label="Why Twisttex"
                title={
                  <span id="why-heading">
                    What buyers actually <span className="italic text-clay">feel</span> working
                    with us
                  </span>
                }
                lead="Capability only matters when it survives contact with a real season. These are the six commitments our buyers experience on every programme."
              />
            </div>
          </div>

          <ol className="lg:col-span-8 max-sm:grid max-sm:grid-cols-2 max-sm:gap-3">
            {whyPoints.map((point) => (
              <motion.li
                key={point.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className="group grid gap-3 border-t border-ink/10 py-8 transition-colors duration-300 last:border-b hover:bg-parchment/50 sm:grid-cols-[5.5rem_1fr] sm:gap-6 sm:px-6 sm:py-9 max-sm:flex max-sm:h-full max-sm:flex-col max-sm:gap-0 max-sm:rounded-lg max-sm:border max-sm:border-ink/10 max-sm:bg-white/70 max-sm:p-4 max-sm:shadow-sm max-sm:hover:border-clay/30"
              >
                <span className="font-display text-lg italic text-thread transition-colors duration-300 group-hover:text-clay max-sm:text-sm">
                  {point.index}
                </span>
                <div>
                  <h3 className="font-display text-3xl leading-tight font-medium tracking-tight sm:text-4xl max-sm:mt-2 max-sm:text-base max-sm:leading-snug">
                    {point.title}
                  </h3>
                  <p className="mt-2.5 max-w-xl leading-relaxed text-ink/65 max-sm:mt-1.5 max-sm:text-[11px] max-sm:leading-snug">
                    {point.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
