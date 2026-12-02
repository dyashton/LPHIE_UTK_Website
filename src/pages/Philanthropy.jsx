import { useContext, useMemo } from "react"
import Title from "../components/Title"
import PageContainer from "../components/PageContainer"
import Reveal from "../components/Reveal"
import FlagBar from "../components/FlagBar"
import SealFrame from "../components/SealFrame"
import DragonSeal from "../components/DragonSeal"
import { BrothersContext } from "../providers/BrothersContext"
import { Link } from "react-router-dom"
import serviceDay from "../assets/chapter/service-day.jpg"
import bluePolos from "../assets/chapter/blue-polos.jpg"

export default function Philanthropy() {
  const { galleryImages } = useContext(BrothersContext)
  const shots = useMemo(() => (galleryImages || []).slice(0, 4), [galleryImages])

  return (
    <PageContainer className="pb-20">
      <Title as="h1" variant="page" text="Philanthropy" />
      <FlagBar className="mt-6" />

      <Reveal className="mt-12 max-w-4xl">
        <Title as="h2" variant="section" text="Be The Match" />
        <p className="mt-4 text-lg sm:text-xl leading-relaxed text-text-primary/90">
          Lambda Phi Epsilon’s official philanthropy is the National Marrow Donor Program, operating as Be The Match. Through bone marrow donor registry drives, educational campaigns, and fundraising, we help patients battling blood cancers and other life-threatening diseases find life-saving matches.
        </p>
        <p className="mt-4 text-lg sm:text-xl leading-relaxed text-text-primary/90">
          Asian and minority communities are underrepresented in bone marrow registries, making our involvement especially meaningful. Every swab and every conversation can save a life.
        </p>
      </Reveal>

      <Reveal className="mt-12 mist-wash -mx-4 sm:-mx-8 px-4 sm:px-8 py-10">
        <div className="flex items-center gap-4 mb-6">
          <DragonSeal size={36} className="seal-stamp" />
          <p className="font-cinzel text-text-primary text-lg sm:text-xl">
            Representation saves lives
          </p>
        </div>
        <p className="text-text-secondary text-base sm:text-lg max-w-2xl">
          When minority donors are scarce, patients wait longer. Beta Kappa hosts drives and awareness work so more Asian and minority patients find a match.
        </p>
        {shots.length > 0 && (
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {shots.map((url) => (
              <SealFrame key={url} size="sm" className="aspect-square">
                <img src={url} alt="" className="h-full w-full object-cover bg-primary" loading="lazy" />
              </SealFrame>
            ))}
          </div>
        )}
        <a
          href="https://bethematch.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block font-cinzel text-accent text-lg underline underline-offset-8 decoration-accent/70 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
        >
          Visit Be The Match →
        </a>
      </Reveal>

      <Reveal className="mt-14 max-w-4xl" delay={0.05}>
        <Title as="h2" variant="section" text="Local Impact" />
        <p className="mt-4 text-lg sm:text-xl leading-relaxed text-text-primary/90">
          Beyond our national philanthropy, the Beta Kappa Chapter supports local community initiatives, campus charities, and cultural organizations to extend our impact beyond the fraternity.
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <SealFrame size="sm" className="aspect-4/3">
            <img src={serviceDay} alt="Brothers shoveling gravel at a community service project" className="h-full w-full object-cover bg-primary" loading="lazy" />
          </SealFrame>
          <SealFrame size="sm" className="aspect-4/3">
            <img src={bluePolos} alt="Beta Kappa brothers in chapter polos on campus" className="h-full w-full object-cover bg-primary" loading="lazy" />
          </SealFrame>
        </div>
        <Link
          to="/contact"
          className="mt-6 inline-block text-accent underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
        >
          Want to partner with us? Get in touch →
        </Link>
      </Reveal>
    </PageContainer>
  )
}
