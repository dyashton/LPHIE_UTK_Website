import Navbar from "./Navbar"
import Footer from "./Footer"
import CursorClouds from "./CursorClouds"
import LPHIELogo from "../assets/logo.svg"
import silk from "../assets/heritage/textures/silk-phoenix-dragon-ink.webp"

export default function Layout({ children }) {
    return (
        <div className="w-full min-h-dvh flex flex-col relative bg-background">
            {/* Site background: Yuan phoenix-and-dragon silk (CMA 1995.73, CC0), recoloured to ink and royal blue.
                Fixed to the viewport so the medallions stay put while pages scroll over them.
                Kept faint, and fainter still in the middle where the content sits. */}
            <div
                className="pointer-events-none fixed inset-0 bg-cover bg-center opacity-[0.09] [mask-image:radial-gradient(ellipse_at_center,rgba(0,0,0,0.35),#000_85%)]"
                style={{ backgroundImage: `url(${silk})` }}
                aria-hidden="true"
            />
            <div
                className="absolute top-0 left-0 right-0 inset-0 w-full h-full pointer-events-none"
                style={{
                    backgroundImage: `url(${LPHIELogo})`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    backgroundSize: 'clamp(220px, 55vw, 520px)',
                    opacity: 0.07
                }}
                aria-hidden="true"
            />

            <CursorClouds />

            <header className="fixed top-0 left-0 right-0 z-50 w-full overflow-visible">
                <Navbar />
            </header>
            <div className="relative z-10 flex-1 min-w-0 overflow-x-hidden">
                {children}
            </div>
            <Footer />
        </div>
    )
}