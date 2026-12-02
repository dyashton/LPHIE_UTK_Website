import { motion, useReducedMotion } from "framer-motion"
import Title from "../components/Title"
import PageContainer from "../components/PageContainer"
import FlagBar from "../components/FlagBar"
import DragonSeal from "../components/DragonSeal"
import Reveal from "../components/Reveal"

export default function Merch() {
  const reduced = useReducedMotion()

  return (
    <PageContainer className="pb-20">
      <Title as="h1" variant="page" text="Merch" />
      <FlagBar className="mt-6" />

      <Reveal className="mt-16 flex flex-col items-center text-center max-w-lg mx-auto">
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <DragonSeal size={120} className="seal-stamp mx-auto" />
        </motion.div>
        <p className="mt-8 font-cinzel text-2xl sm:text-3xl text-text-primary tracking-wide">
          Drop pending
        </p>
        <p className="mt-4 text-text-secondary text-base sm:text-lg leading-relaxed">
          Chapter gear is on the way. Follow along for the first Beta Kappa release — seals, letters, and cloud marks.
        </p>
        <a
          href="https://www.instagram.com/utklphie/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 font-cinzel text-accent text-lg underline underline-offset-8 decoration-accent/70 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
        >
          @lphie_utk
        </a>
      </Reveal>
    </PageContainer>
  )
}
