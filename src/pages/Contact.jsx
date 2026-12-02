import { useContext, useMemo } from "react"
import Title from "../components/Title"
import PageContainer from "../components/PageContainer"
import Reveal from "../components/Reveal"
import FlagBar from "../components/FlagBar"
import FormPanel from "../components/FormPanel"
import SealFrame from "../components/SealFrame"
import { BrothersContext } from "../providers/BrothersContext"
import { Link } from "react-router-dom"

const DESK_ROLES = ["President", "External Vice President", "Internal Vice President"]

const socials = [
  { name: "Instagram", href: "https://www.instagram.com/utklphie/" },
  { name: "Facebook", href: "https://www.facebook.com/lphie.utk" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/lambda-phi-epsilon-utk" },
]

export default function Contact() {
  const { brothers, images } = useContext(BrothersContext)

  const desk = useMemo(() => {
    const list = brothers || []
    return DESK_ROLES.map((role) => list.find((b) => b.position === role)).filter(Boolean)
  }, [brothers])

  return (
    <PageContainer className="pb-20">
      <Title as="h1" variant="page" text="Contact" />
      <FlagBar className="mt-6" />

      <div className="main-content mt-10 grid grid-cols-1 lg:grid-cols-3 gap-10 w-full">
        <Reveal className="lg:col-span-2 flex flex-col items-start">
          <Title as="h2" variant="section" className="mb-4" text="Interested in Joining?" />
          <p className="text-lg text-text-primary/90">
            Fill out the form below or email{" "}
            <a
              className="text-accent underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
              href="mailto:ady@vols.utk.edu"
            >
              ady@vols.utk.edu
            </a>
            .
          </p>
          <FormPanel className="w-full mt-6" label="Beta Kappa · Contact">
            <iframe
              title="Lambda Phi Epsilon UTK interest form"
              src="https://docs.google.com/forms/d/e/1FAIpQLSfKC8ET91TtOUdHLDiq2BQEHO-QRqdhP1KCGpkW0EzGfVtkAA/viewform?embedded=true"
              className="w-full h-[900px] sm:h-[1000px]"
            >
              Loading…
            </iframe>
          </FormPanel>
        </Reveal>

        <Reveal className="lg:col-span-1 space-y-10" delay={0.05}>
          {desk.length > 0 && (
            <div>
              <Title as="h2" variant="section" className="!text-xl sm:!text-2xl mb-4" text="Chapter Desk" />
              <ul className="space-y-5">
                {desk.map((b) => (
                  <li key={b.lineName}>
                    <Link
                      to={`/brothers#${encodeURIComponent(b.lineName)}`}
                      className="group flex gap-3 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                    >
                      {images?.[b.lineName] ? (
                        <SealFrame size="sm" className="w-14 h-16 shrink-0">
                          <img
                            src={images[b.lineName]}
                            alt=""
                            className="h-full w-full object-cover bg-primary"
                            loading="lazy"
                          />
                        </SealFrame>
                      ) : (
                        <div className="w-14 h-16 bg-primary shrink-0" />
                      )}
                      <div>
                        <p className="text-xs text-text-secondary tracking-wide">{b.position}</p>
                        <p className="text-text-primary font-medium">
                          {b.firstName}{" "}
                          <span className="font-cinzel text-accent">&quot;{b.lineName}&quot;</span>
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <Title as="h2" variant="section" className="!text-xl sm:!text-2xl mb-4" text="General & Alumni" />
            <p className="text-text-secondary">
              Alumni, parents, and campus partners — email us anytime. We&apos;d love to hear from you.
            </p>
            <a
              className="mt-3 inline-block text-accent underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
              href="mailto:ady@vols.utk.edu"
            >
              ady@vols.utk.edu
            </a>
          </div>

          <div>
            <Title as="h2" variant="section" className="!text-xl sm:!text-2xl mb-4" text="Follow Us" />
            <ul className="space-y-2">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    className="text-accent underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </PageContainer>
  )
}
