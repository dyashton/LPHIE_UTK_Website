import { useContext, useMemo } from "react"
import Title from "../components/Title"
import PageContainer from "../components/PageContainer"
import Reveal from "../components/Reveal"
import InstagramStrip from "../components/InstagramStrip"
import FlagBar from "../components/FlagBar"
import DragonSeal from "../components/DragonSeal"
import SealFrame from "../components/SealFrame"
import { BrothersContext } from "../providers/BrothersContext"
import { Link } from "react-router-dom"
import charterCertificate from "../assets/chapter/charter-certificate.jpg"

const values = [
  {
    name: "Authenticity",
    text: "We believe in being real — with ourselves and with each other. Authenticity means showing up without masks, embracing our identities, and standing firm in our principles.",
  },
  {
    name: "Courageous Leadership",
    text: "Leadership is not about titles — it is about action. We challenge ourselves to make difficult decisions, speak up for what is right, and serve as role models on campus and beyond.",
  },
  {
    name: "Cultural Heritage",
    text: "Our fraternity was founded to uplift and empower the Asian American community. We honor our roots by educating, advocating, and celebrating the cultures that shape our identities.",
  },
  {
    name: "Love",
    text: "Love is the foundation of brotherhood — loyalty, sacrifice, support, and trust. The bonds we build are not temporary; they are lifelong.",
  },
  {
    name: "Wisdom",
    text: "We pursue knowledge in the classroom and in life. Wisdom means learning from experience, seeking mentorship, and striving for continuous self-improvement.",
  },
]

export default function About() {
  const { galleryImages, brothers, images } = useContext(BrothersContext)
  const proofShots = useMemo(() => (galleryImages || []).slice(0, 3), [galleryImages])
  const faces = useMemo(() => {
    return (brothers || [])
      .filter((b) => b.position !== "Alumni" && b.position !== "Inactive" && images?.[b.lineName])
      .slice(0, 4)
  }, [brothers, images])

  return (
    <PageContainer className="pb-20">
      <Title as="h1" variant="page" text="Beta Kappa Chapter" />
      <FlagBar className="mt-6" />

      <Reveal className="mt-12">
        <Title as="h2" variant="section" text="What is Lambda Phi Epsilon?" />
        <p className="mt-4 text-lg sm:text-xl max-w-4xl leading-relaxed text-text-primary/90">
          Lambda Phi Epsilon is the world’s largest and fastest-growing international Asian-interest fraternity. Founded in 1981 at UCLA, it fosters leadership, academic excellence, cultural awareness, and community service. Although rooted in Asian heritage, Lambda Phi Epsilon is open to men of all backgrounds who believe in its mission and values.
        </p>
      </Reveal>

      <Reveal className="mt-14" delay={0.05}>
        <Title as="h2" variant="section" text="About the Beta Kappa Chapter" />
        <p className="mt-4 text-lg sm:text-xl max-w-4xl leading-relaxed text-text-primary/90">
          The Beta Kappa Chapter of Lambda Phi Epsilon was founded at the University of Tennessee, Knoxville with the purpose of creating a strong, values-driven brotherhood on campus. Since our founding as an associate chapter in 2020 and lettering as Beta Kappa in June 2025, we have been dedicated to cultivating leaders, scholars, and community advocates who positively impact the university and the surrounding community.
        </p>
        <p className="mt-4 text-lg sm:text-xl max-w-4xl leading-relaxed text-text-primary/90">
          Our chapter is built on unity, accountability, and growth. Whether through campus involvement, cultural programming, philanthropy, or social bonding, Beta Kappa strives to leave a lasting legacy. We are more than a fraternity — we are a family.
        </p>
        <figure className="mt-8 max-w-4xl">
          <SealFrame className="aspect-3/2">
            <img src={charterCertificate} alt="Beta Kappa brothers holding the chapter charter" className="h-full w-full object-cover bg-primary" loading="lazy" />
          </SealFrame>
          <figcaption className="mt-3 text-sm text-text-secondary">Brothers with the chapter charter.</figcaption>
        </figure>
        <div className="mt-6 flex flex-wrap gap-4 text-accent">
          <Link to="/brothers" className="underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60">Meet the Brothers</Link>
          <Link to="/chapter-timeline" className="underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60">Chapter Timeline</Link>
          <Link to="/family-tree" className="underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60">Family Tree</Link>
        </div>
      </Reveal>

      {(proofShots.length > 0 || faces.length > 0) && (
        <Reveal className="mt-14 mist-wash -mx-4 sm:-mx-8 px-4 sm:px-8 py-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {faces.map((b) => (
              <SealFrame key={b.lineName} size="sm" className="aspect-3/4">
                <img
                  src={images[b.lineName]}
                  alt={b.getFullName()}
                  className="h-full w-full object-cover bg-primary"
                  loading="lazy"
                />
              </SealFrame>
            ))}
            {faces.length < 4 &&
              proofShots.slice(0, 4 - faces.length).map((url) => (
                <SealFrame key={url} size="sm" className="aspect-3/4">
                  <img src={url} alt="" className="h-full w-full object-cover bg-primary" loading="lazy" />
                </SealFrame>
              ))}
          </div>
        </Reveal>
      )}

      <Reveal className="mt-14" delay={0.05}>
        <div className="flex items-center gap-4 mb-6">
          <DragonSeal size={40} className="seal-stamp" />
          <FlagBar widthClassName="w-12" />
        </div>
        <Title as="h2" variant="section" text="Our Mission" />
        <p className="mt-4 text-xl sm:text-2xl lg:text-3xl font-cinzel text-text-primary max-w-3xl leading-snug">
          Cultivate leadership, promote academic excellence, and strengthen community through lifelong brotherhood.
        </p>
      </Reveal>

      <Reveal className="mt-14" delay={0.05}>
        <Title as="h2" variant="section" className="mb-8" text="Our Values" />
        <ol className="space-y-8 max-w-3xl">
          {values.map((v, i) => (
            <li key={v.name} className="flex gap-5 sm:gap-6">
              <span className="font-cinzel text-accent text-sm sm:text-base tabular-nums pt-1 shrink-0 w-8">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-cinzel text-text-primary text-xl sm:text-2xl">{v.name}</h3>
                <p className="mt-2 text-base sm:text-lg text-text-secondary leading-relaxed">{v.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal className="mt-14" delay={0.05}>
        <Title as="h2" variant="section" text="Our Philanthropy" />
        <p className="mt-4 text-lg sm:text-xl max-w-4xl leading-relaxed text-text-primary/90">
          Our national philanthropy is Be The Match (National Marrow Donor Program). Asian and minority communities are underrepresented in bone marrow registries — our drives and awareness work help close that gap.
        </p>
        <Link
          to="/philanthropy"
          className="mt-4 inline-block text-accent underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
        >
          Learn more about our philanthropy →
        </Link>
      </Reveal>

      <Reveal className="mt-14">
        <InstagramStrip thumbs={proofShots} />
      </Reveal>
    </PageContainer>
  )
}
