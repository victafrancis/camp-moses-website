// Shared pieces for the 2026-12 "new feel": trail-sign buttons, hill edges, polaroid photos.
// GIFT Canada's site uses soft pill buttons and straight bands; Camp Moses uses these instead.
import Image from "next/image"

// Buttons look like painted trail signs: small corners and a darker "edge" underneath.
export const btnSun =
  "inline-flex items-center justify-center gap-2 min-h-14 px-7 rounded-md bg-camp-orange text-camp-ink text-lg font-bold shadow-[0_4px_0_#b5650f] hover:translate-y-[2px] hover:shadow-[0_2px_0_#b5650f] transition-all"
export const btnPaper =
  "inline-flex items-center justify-center gap-2 min-h-14 px-7 rounded-md bg-camp-cream text-camp-ink text-lg font-bold shadow-[0_4px_0_#cfc4ab] hover:translate-y-[2px] hover:shadow-[0_2px_0_#cfc4ab] transition-all"
export const btnLeaf =
  "inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-md bg-camp-green text-white text-base md:text-lg font-bold shadow-[0_4px_0_#2c3315] hover:translate-y-[2px] hover:shadow-[0_2px_0_#2c3315] transition-all"

// A soft hillside line where one band meets the next. `fill` is the colour of the band below.
export function Hills({ fill, className = "" }: { fill: string; className?: string }) {
  return (
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden className={`block w-full h-10 md:h-20 ${className}`}>
      <path d="M0 62 C 180 20 330 18 520 48 S 860 92 1040 52 S 1330 10 1440 40 L1440 90 L0 90 Z" fill={fill} />
    </svg>
  )
}

// Small uppercase label, like the words on a park sign.
export function Sign({ children, className = "text-camp-green" }: { children: React.ReactNode; className?: string }) {
  return <p className={`sign-label ${className}`}>{children}</p>
}

export function Polaroid({
  src,
  alt,
  caption,
  tilt = 0,
  className = "",
  sizes = "(max-width: 768px) 80vw, 30vw",
}: {
  src: string
  alt: string
  caption?: string
  tilt?: number
  className?: string
  sizes?: string
}) {
  return (
    <figure className={`polaroid ${className}`} style={{ transform: `rotate(${tilt}deg)` }}>
      <div className="relative aspect-[4/3] overflow-hidden bg-camp-cream">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
      <figcaption className="font-hand text-2xl text-camp-ink/80 text-center py-2 leading-tight">{caption ?? " "}</figcaption>
    </figure>
  )
}

export function Heading({ sign, title, intro, light = false }: { sign?: string; title: string; intro?: string; light?: boolean }) {
  return (
    <div className="max-w-3xl mb-10 md:mb-14">
      {sign && <Sign className={light ? "text-camp-orange" : "text-camp-green"}>{sign}</Sign>}
      <h2 className={`mt-3 text-3xl md:text-5xl font-bold font-serif leading-tight ${light ? "text-white" : "text-camp-ink"}`}>{title}</h2>
      {intro && <p className={`mt-4 text-lg md:text-xl leading-relaxed ${light ? "text-white/90" : "text-muted-foreground"}`}>{intro}</p>}
    </div>
  )
}

// A yellow sticky note for things the board still has to give us. Only for the mockup.
export function ReviewNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-6 inline-block max-w-xl rotate-[-1deg] bg-[#fff3b0] px-4 py-3 text-base text-camp-ink shadow-md border border-[#e9d77a]">
      <span className="font-bold">For review: </span>
      {children}
    </p>
  )
}
