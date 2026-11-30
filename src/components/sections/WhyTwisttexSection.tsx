import { motion } from "framer-motion";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { fadeUp, VIEWPORT } from "../../lib/motion";
import { whyPoints } from "../../data/capabilities";

export function WhyTwisttexSection() {
  return (
    <section
      id="why-twisttex"
      className="bg-paper py-14 sm:py-24 lg:py-32"
      aria-labelledby="why-heading"
    >
      <Container>
        <div className="grid gap-8 sm:gap-14 lg:grid-cols-12 lg:gap-10">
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

          <ol className="lg:col-span-8">
            {whyPoints.map((point) => (
              <motion.li
                key={point.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT}
                className="group grid grid-cols-[2.25rem_1fr] gap-x-4 gap-y-1 border-t border-ink/10 py-5 transition-colors duration-300 last:border-b hover:bg-parchment/50 sm:grid-cols-[5.5rem_1fr] sm:gap-6 sm:px-6 sm:py-9"
              >
                <span className="font-display text-base italic text-thread transition-colors duration-300 group-hover:text-clay sm:text-lg">
                  {point.index}
                </span>
                <div>
                  <h3 className="font-display text-2xl leading-tight font-medium tracking-tight sm:text-4xl">
                    {point.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/65 sm:mt-2.5">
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
