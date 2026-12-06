import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { VideoEmbed } from "@/components/video-embed"
import { Timeline } from "@/components/timeline"
import { BoardSection } from "@/components/board-section"
import { NewsletterSection } from "@/components/newsletter-section"
import { KuboGallery } from "@/components/kubo-gallery"
import {
  ArrowRight,
  Heart,
  Users,
  TreePine,
  HandHeart,
  Sprout,
  Map,
  Users2,
  ShieldCheck,
  Receipt,
  Hammer,
  MapPin,
  Phone,
  Mail,
  Facebook,
  HandCoins,
  BookOpen,
  Home as HomeIcon,
} from "lucide-react"
import { getHomeContent, getContactContent } from "@/lib/content"

export const metadata: Metadata = {
  title: "Camp Moses - Christian Family Camp and Retreat Centre in Tapaz, Capiz",
  description:
    "Camp Moses is a family camp and retreat centre in Tapaz, Capiz, Philippines, built since 2018 by local workers and friends of GIFT Canada, a registered Canadian charity.",
  keywords: ["Christian retreat center", "family camp Philippines", "youth ministry Tapaz", "spiritual retreat Capiz", "Camp Moses", "GIFT Canada"],
  openGraph: {
    title: "Camp Moses - Discover Nature, Rediscover Your Soul",
    description: "A family camp and retreat centre in Tapaz, Capiz, and a project of GIFT Canada.",
    type: "website",
    siteName: "Camp Moses",
    locale: "en_PH",
    images: [{ url: "/og-social-card.png", width: 1200, height: 630, alt: "Camp Moses - Discover Nature, Rediscover Your Soul" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Camp Moses - Discover Nature, Rediscover Your Soul",
    description: "A family camp and retreat centre in Tapaz, Capiz",
    images: ["/og-social-card.png"],
  },
}

// Shared button styles: big, high-contrast targets that are easy to read and tap
const btnPrimary =
  "inline-flex items-center justify-center gap-2 min-h-14 px-8 rounded-full bg-camp-orange text-camp-ink text-lg font-semibold shadow-sm hover:bg-camp-orange-hover transition-colors"
const btnLight =
  "inline-flex items-center justify-center gap-2 min-h-14 px-8 rounded-full bg-white text-camp-ink text-lg font-semibold hover:bg-camp-cream transition-colors"
const btnGreen =
  "inline-flex items-center justify-center gap-2 min-h-12 px-6 rounded-full bg-camp-green text-white text-base md:text-lg font-semibold hover:bg-camp-forest transition-colors"

function SectionHeading({ title, intro, light = false }: { title: string; intro?: string; light?: boolean }) {
  return (
    <div className="max-w-3xl mb-10 md:mb-14">
      <h2 className={`text-3xl md:text-5xl font-bold font-serif leading-tight ${light ? "text-white" : "text-camp-green"}`}>{title}</h2>
      {intro && <p className={`mt-4 text-lg md:text-xl leading-relaxed ${light ? "text-white/90" : "text-muted-foreground"}`}>{intro}</p>}
    </div>
  )
}

export default function HomePage() {
  const content = getHomeContent()
  const contact = getContactContent()
  const visionIcons = [Users, TreePine, HandHeart]
  const impactIcons: { [key: string]: any } = { Sprout, Map, Users2 }
  const trustIcons = [ShieldCheck, Receipt, Hammer]
  const helpIcons = [HandCoins, BookOpen, HomeIcon]
  const telHref = `tel:+63${contact.phone.replace(/-/g, "").replace(/^0/, "")}`

  return (
    <main>
      {/* Hero: a real photo of the camp, words on a dark fade so they stay readable */}
      <section className="relative min-h-[80vh] md:min-h-[88vh] flex items-end text-white">
        <Image
          src={content.hero.backgroundImage}
          alt="The bamboo bridge and gazebo over the pond at Camp Moses, with a kubo behind"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        <div className="relative container mx-auto px-4 pb-14 md:pb-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-7xl font-bold font-serif leading-tight text-balance">{content.hero.title}</h1>
            <p className="mt-5 text-lg md:text-2xl leading-relaxed text-white/95">{content.hero.subtitle}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link href={content.hero.ctaButtons[0].href} className={btnPrimary}>
                {content.hero.ctaButtons[0].text} <Heart className="h-5 w-5" aria-hidden />
              </Link>
              <Link href={content.hero.ctaButtons[1].href} className={btnLight}>
                {content.hero.ctaButtons[1].text} <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why you can trust us */}
      <section aria-label="About GIFT Canada" className="bg-camp-forest text-white">
        <div className="container mx-auto px-4 py-8 md:py-10 grid gap-6 md:grid-cols-3">
          {content.trust.map((item, i) => {
            const Icon = trustIcons[i]
            return (
              <div key={item.title} className="flex gap-4 items-start">
                <Icon className="h-8 w-8 shrink-0 text-camp-orange" aria-hidden />
                <div>
                  <p className="text-lg font-semibold">{item.title}</p>
                  <p className="text-base text-white/85 leading-relaxed">{item.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Our story */}
      <section id="story" className="py-16 md:py-24 bg-camp-cream scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center gap-8 mb-12 md:mb-16">
            <div className="flex-1">
              <h2 className="text-3xl md:text-5xl font-bold font-serif text-camp-green leading-tight">{content.story.title}</h2>
              <p className="mt-4 text-lg md:text-xl leading-relaxed text-muted-foreground max-w-2xl">{content.story.intro}</p>
            </div>
            <Image
              src={content.mission.logoImage}
              alt="Camp Moses logo"
              width={260}
              height={200}
              className="w-44 md:w-64 h-auto mx-auto md:mx-0"
            />
          </div>

          <div className="space-y-14 md:space-y-20">
            {content.story.steps.map((step, i) => (
              <div key={step.title} className="grid md:grid-cols-2 gap-6 md:gap-12 items-center">
                <div className={`relative aspect-[16/10] rounded-2xl overflow-hidden shadow-md ${i % 2 ? "md:order-2" : ""}`}>
                  <Image src={step.image} alt={step.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                </div>
                <div>
                  <p className="text-xl font-bold text-camp-green">{step.year}</p>
                  <h3 className="mt-1 text-2xl md:text-4xl font-bold font-serif text-camp-ink">{step.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What your gift supports */}
      <section id="projects" className="py-16 md:py-24 bg-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <SectionHeading title={content.projects.title} intro={content.projects.intro} />
          <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
            {content.projects.items.map((item) => (
              <article key={item.title} className="rounded-2xl overflow-hidden border border-[#e4dccb] bg-white shadow-sm flex flex-col">
                <div className="relative aspect-[16/10] bg-camp-cream">
                  <Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="text-2xl font-bold font-serif text-camp-ink">{item.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Link href="/donate" className={btnPrimary}>
              Support these projects <Heart className="h-5 w-5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section id="impact" className="py-14 md:py-20 bg-camp-cream scroll-mt-20">
        <div className="container mx-auto px-4">
          <h2 className="text-center text-3xl md:text-4xl font-bold font-serif text-camp-green">{content.impact.title}</h2>
          <p className="text-center mt-3 text-lg text-muted-foreground">{content.impact.description}</p>
          <div className="mt-10 grid grid-cols-3 gap-3 md:gap-8 max-w-5xl mx-auto">
            {content.impact.stats.map((stat) => {
              const Icon = impactIcons[stat.icon]
              return (
                <div key={stat.text} className="flex flex-col items-center text-center">
                  <Icon className="h-8 w-8 md:h-10 md:w-10 text-camp-green" aria-hidden />
                  <div className="mt-2 text-3xl md:text-6xl font-bold font-serif text-camp-green">{stat.number}</div>
                  <p className="mt-1 text-sm md:text-lg font-medium text-camp-ink leading-snug">{stat.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Photos */}
      <section id="life" className="py-16 md:py-24 bg-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <SectionHeading title={content.life.title} intro={content.life.intro} />
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[9rem] md:auto-rows-[13rem] gap-3 md:gap-4">
            {content.life.photos.map((p, i) => (
              <div
                key={p.src}
                className={`relative rounded-xl overflow-hidden bg-camp-cream ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 5 ? "md:col-span-2" : ""}`}
              >
                <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ways to help */}
      <section id="help" className="py-16 md:py-24 bg-camp-forest text-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <SectionHeading title={content.help.title} light />
          <div className="grid md:grid-cols-3 gap-6">
            {content.help.items.map((item, i) => {
              const Icon = helpIcons[i]
              return (
                <div key={item.title} className="rounded-2xl bg-white text-camp-ink p-7 md:p-8 flex flex-col">
                  <Icon className="h-10 w-10 text-camp-green" aria-hidden />
                  <h3 className="mt-4 text-2xl font-bold font-serif">{item.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-muted-foreground flex-1">{item.text}</p>
                  <Link href={item.href} className={`${i === 0 ? btnPrimary : btnGreen} mt-6 self-start`}>
                    {item.cta} <ArrowRight className="h-5 w-5" aria-hidden />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Kubos */}
      <KuboGallery />

      {/* Beliefs and videos */}
      <section id="mission" className="py-16 md:py-24 bg-camp-cream scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold font-serif text-camp-green leading-tight">Our mission</h2>
              <p className="mt-4 text-lg md:text-xl leading-relaxed text-muted-foreground">{content.mission.missionStatement}</p>
              <blockquote className="mt-8 border-l-4 border-camp-orange pl-5">
                <p className="text-xl md:text-2xl font-serif italic text-camp-green leading-snug">&ldquo;{content.mission.scripture.text}&rdquo;</p>
                <cite className="mt-2 block not-italic font-semibold text-camp-ink">{content.mission.scripture.reference}</cite>
              </blockquote>
              <h3 className="mt-10 text-2xl font-bold font-serif text-camp-ink">{content.vision.statement}</h3>
              <ul className="mt-5 space-y-5">
                {content.vision.promises.map((promise, i) => {
                  const Icon = visionIcons[i]
                  return (
                    <li key={promise.title} className="flex gap-4">
                      <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-camp-green">
                        <Icon className="h-5 w-5 text-white" aria-hidden />
                      </span>
                      <span>
                        <span className="block text-xl font-bold font-serif text-camp-ink">{promise.title}</span>
                        <span className="block text-lg leading-relaxed text-muted-foreground">{promise.description}</span>
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-serif text-camp-green">{content.watch.title}</h2>
              <p className="mt-3 text-lg text-muted-foreground">{content.watch.intro}</p>
              <div className="mt-6 space-y-6">
                <VideoEmbed videoId={content.mission.missionVideo} title="Our mission at Camp Moses" />
                <VideoEmbed videoId={content.mission.theBeginningVideo} title="The beginning of Camp Moses" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History */}
      <Timeline />

      {/* Give band */}
      <section className="relative py-20 md:py-28 text-white">
        <Image src="/photos/kids-camp-shirts.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-camp-forest/85" />
        <div className="relative container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold font-serif leading-tight">{content.donationTeaser.title}</h2>
          <p className="mt-5 text-lg md:text-xl leading-relaxed text-white/95">{content.donationTeaser.description}</p>
          <Link href="/donate" className={`${btnPrimary} mt-8`}>
            {content.donationTeaser.ctaText} <Heart className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </section>

      {/* Leadership */}
      <BoardSection />

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24 bg-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <SectionHeading title={content.contactSection.title} intro={content.contactSection.description} />
              <ul className="space-y-6 text-lg">
                <li className="flex gap-4">
                  <MapPin className="h-7 w-7 shrink-0 text-camp-green" aria-hidden />
                  <span>
                    <span className="block font-semibold text-camp-ink">Where we are</span>
                    <span className="text-muted-foreground">{contact.address}</span>
                  </span>
                </li>
                <li className="flex gap-4">
                  <Phone className="h-7 w-7 shrink-0 text-camp-green" aria-hidden />
                  <span>
                    <span className="block font-semibold text-camp-ink">Phone (Philippines)</span>
                    <a href={telHref} className="text-muted-foreground underline underline-offset-4 hover:text-camp-green">{contact.phone}</a>
                  </span>
                </li>
                <li className="flex gap-4">
                  <Mail className="h-7 w-7 shrink-0 text-camp-green" aria-hidden />
                  <span>
                    <span className="block font-semibold text-camp-ink">Email</span>
                    <a href={`mailto:${contact.email}`} className="text-muted-foreground underline underline-offset-4 hover:text-camp-green [overflow-wrap:anywhere]">{contact.email}</a>
                  </span>
                </li>
                <li className="flex gap-4">
                  <Facebook className="h-7 w-7 shrink-0 text-camp-green" aria-hidden />
                  <span>
                    <span className="block font-semibold text-camp-ink">Facebook</span>
                    <a href={contact.facebookUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground underline underline-offset-4 hover:text-camp-green">
                      {contact.facebook}
                    </a>
                  </span>
                </li>
              </ul>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
              <Image src="/photos/welcome-candelaria.jpg" alt="The welcome arch on the road into Barangay Candelaria, Tapaz" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Updates sign-up */}
      <NewsletterSection />
    </main>
  )
}
