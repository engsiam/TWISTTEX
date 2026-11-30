import { motion } from "framer-motion";
import { Container } from "../ui/Container";
import { fadeUp, staggerParent, VIEWPORT } from "../../lib/motion";
import { trustPoints } from "../../data/capabilities";

export function TrustStripSection() {
  return (
    <section aria-label="Capability highlights" className="border-b border-ink/10 bg-paper">
      <Container className="py-10 sm:py-16">
        <motion.dl
          variants={staggerParent(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="grid grid-cols-2 gap-x-5 gap-y-7 sm:gap-10 lg:grid-cols-4 lg:gap-0"
        >
          {trustPoints.map((point, index) => (
            <motion.div
              key={point.id}
              variants={fadeUp}
              className="flex flex-col gap-1.5 lg:border-l lg:border-ink/10 lg:px-8 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="text-[11px] font-bold tracking-[0.2em] text-clay tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <dt className="font-display text-lg font-medium sm:text-xl">{point.title}</dt>
              <dd className="text-[13px] leading-relaxed text-ink/65 sm:text-sm">{point.caption}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
