import { motion } from "framer-motion";
import { Container } from "../ui/Container";
import { fadeUp, staggerParent, VIEWPORT } from "../../lib/motion";
import { trustPoints } from "../../data/capabilities";

export function TrustStripSection() {
  return (
    <section aria-label="Capability highlights" className="border-b border-ink/10 bg-paper">
      <Container className="py-14 sm:py-16 max-sm:py-10">
        <motion.dl
          variants={staggerParent(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 max-sm:grid-cols-2 max-sm:gap-x-5 max-sm:gap-y-7"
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
              <dt className="font-display text-xl font-medium max-sm:text-lg">{point.title}</dt>
              <dd className="text-sm leading-relaxed text-ink/65 max-sm:text-[13px]">{point.caption}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
