import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Heart } from "lucide-react"
import { VideoEmbed } from "@/components/video-embed"
import { Timeline } from "@/components/timeline"
import { BoardSection } from "@/components/board-section"
import { Hills, Sign, Polaroid, btnSun } from "@/components/field"
import { getHomeContent } from "@/lib/content"

export const metadata: Metadata = {
  title: "Our story - Camp Moses",
  description: "How Camp Moses began in 2018, our mission, our history of camps and retreats, and the board that leads it.",
}

export default function OurStoryPage() {
  const content = getHomeContent()

  return (
    <main>
      <section className="relative min-h-[48vh] flex items-end text-white bg-camp-forest">
        <Image src="/photos/bridge-gazebo.jpg" alt="The bamboo bridge and gazebo over the pond" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        <div className="relative container mx-auto px-4 pb-20 md:pb-28">
          <Sign className="text-camp-orange">Our story</Sign>
          <h1 className="mt-3 text-4xl md:text-6xl font-bold font-serif leading-tight max-w-3xl">{content.story.title}</h1>
          <p className="mt-4 text-lg md:text-xl text-white/95 max-w-2xl leading-relaxed">{content.story.intro}</p>
        </div>
        <Hills fill="var(--camp-cream)" className="absolute bottom-[-1px] left-0" />
      </section>

      <section className="paper py-14 md:py-20">
        <div className="container mx-auto px-4 space-y-14 md:space-y-20 max-w-5xl">
          {content.story.steps.map((step, i) => (
            <div key={step.title} className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <Polaroid src={step.image} alt={step.alt} caption={step.year} tilt={i % 2 ? 1.5 : -1.5} className={`max-w-md w-full mx-auto ${i % 2 ? "md:order-2" : ""}`} />
              <div>
                <Sign>{step.year}</Sign>
                <h2 className="mt-2 text-2xl md:text-4xl font-bold font-serif text-camp-ink">{step.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="mission" className="bg-white py-16 md:py-24 scroll-mt-20">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <Sign>Why we're here</Sign>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold font-serif text-camp-ink leading-tight">Our mission</h2>
            <p className="mt-4 text-lg md:text-xl leading-relaxed text-muted-foreground">{content.mission.missionStatement}</p>
            <blockquote className="mt-8 border-l-4 border-camp-orange pl-5">
              <p className="text-xl md:text-2xl font-serif italic text-camp-green leading-snug">&ldquo;{content.mission.scripture.text}&rdquo;</p>
              <cite className="mt-2 block not-italic font-semibold text-camp-ink">{content.mission.scripture.reference}</cite>
            </blockquote>
            <h3 className="mt-10 text-2xl font-bold font-serif text-camp-ink">{content.vision.statement}</h3>
            <ul className="mt-5 space-y-5">
              {content.vision.promises.map((promise) => (
                <li key={promise.title} className="border-l-4 border-dashed border-camp-green/40 pl-5">
                  <span className="block text-xl font-bold font-serif text-camp-ink">{promise.title}</span>
                  <span className="block text-lg leading-relaxed text-muted-foreground">{promise.description}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-camp-ink">{content.watch.title}</h2>
            <p className="mt-3 text-lg text-muted-foreground">{content.watch.intro}</p>
            <div className="mt-6 space-y-6">
              <VideoEmbed videoId={content.mission.missionVideo} title="Our mission at Camp Moses" />
              <VideoEmbed videoId={content.mission.theBeginningVideo} title="The beginning of Camp Moses" />
            </div>
          </div>
        </div>
      </section>

      <Timeline />
      <BoardSection />

      <section className="bamboo text-white py-16 md:py-20 text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold font-serif leading-tight">{content.donationTeaser.title}</h2>
          <p className="mt-5 text-lg md:text-xl leading-relaxed text-white/95">{content.donationTeaser.description}</p>
          <Link href="/donate" className={`${btnSun} mt-8`}>
            {content.donationTeaser.ctaText} <Heart className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </section>
    </main>
  )
}
