import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { NewsletterSection } from "@/components/newsletter-section"
import { CampWalk } from "@/components/camp-walk"
import { btnSun, btnPaper, btnLeaf, Hills, Sign, Polaroid, Heading, ReviewNote } from "@/components/field"
import { ArrowRight, Heart, ShieldCheck, Receipt, Hammer, MapPin, Phone, Mail, Facebook, CalendarDays, Quote } from "lucide-react"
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

export default function HomePage() {
  const content = getHomeContent()
  const contact = getContactContent()
  const trustIcons = [ShieldCheck, Receipt, Hammer]
  const telHref = `tel:+63${contact.phone.replace(/-/g, "").replace(/^0/, "")}`
  const tilts = [-3, 2.5, -1.5]

  return (
    <main>
      {/* Hero: the place itself, with a trail-sign label */}
      <section className="relative min-h-[82vh] md:min-h-[90vh] flex items-end text-white bg-camp-forest">
        <Image
          src={content.hero.backgroundImage}
          alt="The bamboo bridge and gazebo over the pond at Camp Moses, with a kubo behind"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
        <div className="relative container mx-auto px-4 pb-24 md:pb-36">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-sm bg-camp-forest/90 px-3 py-2 sign-label text-white">
              <MapPin className="h-4 w-4 text-camp-orange" aria-hidden /> {content.welcome.sign}
            </p>
            <h1 className="mt-5 text-4xl md:text-7xl font-bold font-serif leading-tight text-balance">{content.hero.title}</h1>
            <p className="mt-5 text-lg md:text-2xl leading-relaxed text-white/95">
              A family camp and retreat centre in the hills of Tapaz, built bamboo by bamboo since 2018.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link href="#programs" className={btnSun}>
                See our programs <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
              <Link href="/donate" className={btnPaper}>
                Give to Camp Moses <Heart className="h-5 w-5" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
        <Hills fill="var(--camp-cream)" className="absolute bottom-[-1px] left-0" />
      </section>

      {/* Welcome: a page from the camp's journal */}
      <section id="story" className="paper pt-10 pb-16 md:pt-12 md:pb-24 scroll-mt-20">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <Sign>Welcome to Camp Moses</Sign>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold font-serif leading-tight text-camp-ink">{content.welcome.title}</h2>
            {content.welcome.paragraphs.map((p) => (
              <p key={p} className="mt-5 text-lg md:text-xl leading-relaxed text-muted-foreground">{p}</p>
            ))}
            <Link href="/our-story" className="mt-6 inline-flex items-center gap-2 text-lg font-bold text-camp-green underline underline-offset-8 decoration-2 hover:text-camp-forest">
              Read our story <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <ul className="mt-10 grid sm:grid-cols-3 gap-3 sm:gap-4">
              {content.trust.map((t, i) => {
                const Icon = trustIcons[i]
                return (
                  <li key={t.title} className="flex sm:block items-center gap-3 rounded-md border-2 border-dashed border-camp-green/35 p-3 sm:p-4">
                    <Icon className="h-7 w-7 shrink-0 text-camp-green" aria-hidden />
                    <p className="sm:mt-2 font-bold text-camp-ink leading-snug">{t.title}</p>
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="relative h-[30rem] md:h-[34rem] max-w-xl w-full mx-auto">
            {content.welcome.photos.map((p, i) => (
              <Polaroid
                key={p.src}
                {...p}
                tilt={tilts[i]}
                className={`absolute w-[68%] ${i === 0 ? "left-0 top-0 z-10" : i === 1 ? "right-0 top-[28%] z-20" : "left-[12%] bottom-0 z-30"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Coming up */}
      <section aria-labelledby="coming-up" className="bg-white py-14 md:py-20 border-y border-[#e4dccb]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <Sign>{content.comingUp.sign}</Sign>
              <h2 id="coming-up" className="mt-3 text-3xl md:text-4xl font-bold font-serif text-camp-ink">{content.comingUp.title}</h2>
            </div>
          </div>
          <ul className="grid md:grid-cols-3 gap-5">
            {content.comingUp.items.map((e) => (
              <li key={e.title} className="flex gap-5 rounded-md bg-camp-cream p-5 md:p-6 border-l-[6px] border-camp-orange">
                <CalendarDays className="h-8 w-8 shrink-0 text-camp-green" aria-hidden />
                <div>
                  <p className="sign-label text-camp-green">{e.when}</p>
                  <h3 className="mt-1 text-2xl font-bold font-serif text-camp-ink">{e.title}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted-foreground">{e.text}</p>
                  <p className="mt-3 font-bold text-camp-ink">{e.status}</p>
                </div>
              </li>
            ))}
          </ul>
          <ReviewNote>{content.comingUp.reviewNote}</ReviewNote>
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="paper py-16 md:py-24 scroll-mt-20">
        <div className="container mx-auto px-4">
          <Heading sign={content.programs.sign} title={content.programs.title} intro={content.programs.intro} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.programs.items.map((p) => (
              <article key={p.title} className="flex flex-col rounded-md bg-white shadow-[0_2px_0_#e4dccb,0_10px_24px_rgba(31,36,20,.08)] overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image src={p.image} alt={p.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold font-serif text-camp-ink">{p.title}</h3>
                  <p className="mt-2 sign-label text-camp-green !tracking-[.12em]">For: {p.who}</p>
                  <p className="mt-3 text-lg leading-relaxed text-muted-foreground flex-1">{p.text}</p>
                  {p.href && (
                    <Link href={p.href} className="mt-5 inline-flex items-center gap-2 font-bold text-camp-green underline underline-offset-4 hover:text-camp-forest">
                      {p.href.startsWith("/gallery") ? "See photos" : "Learn more"} <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Voices */}
      <section className="relative bamboo text-white">
        <Hills fill="var(--camp-forest)" className="absolute top-0 left-0 -translate-y-[calc(100%-1px)]" />
        <div className="container mx-auto px-4 py-16 md:py-24">
          <Heading sign={content.voices.sign} title={content.voices.title} light />
          <div className="grid md:grid-cols-3 gap-6">
            {content.voices.items.map((v, i) => (
              <figure key={v.who} className="rounded-md bg-camp-cream text-camp-ink p-7" style={{ transform: `rotate(${[-1, 0.8, -0.6][i]}deg)` }}>
                <Quote className="h-8 w-8 text-camp-orange" aria-hidden />
                <blockquote className="mt-3 font-hand text-3xl leading-snug text-camp-ink/45">
                  Their words about Camp Moses will go here.
                </blockquote>
                <figcaption className="mt-5 border-t border-camp-ink/15 pt-4">
                  <span className="block font-bold text-lg">{v.who}</span>
                  <span className="text-muted-foreground">{v.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <ReviewNote>{content.voices.reviewNote}</ReviewNote>
        </div>
        <Hills fill="var(--camp-cream)" className="-mb-px" />
      </section>

      {/* Walk around the camp */}
      <CampWalk />

      {/* What your gift supports */}
      <section id="projects" className="bg-white py-16 md:py-24 scroll-mt-20">
        <div className="container mx-auto px-4">
          <Heading sign="Give" title={content.projects.title} intro={content.projects.intro} />
          <div className="space-y-12 md:space-y-16 max-w-5xl">
            {content.projects.items.map((item, i) => (
              <article key={item.title} className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-6 md:gap-12 items-center">
                <Polaroid
                  src={item.image}
                  alt={item.alt}
                  tilt={i % 2 ? 1.5 : -1.5}
                  className={`max-w-md w-full mx-auto ${i % 2 ? "md:order-2" : ""}`}
                  sizes="(max-width: 768px) 90vw, 40vw"
                />
                <div>
                  <p className="font-serif text-6xl font-bold text-camp-orange/70 leading-none">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-2xl md:text-4xl font-bold font-serif text-camp-ink">{item.title}</h3>
                  <p className="mt-4 text-lg md:text-xl leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-14">
            <Link href="/donate" className={btnSun}>
              Support these projects <Heart className="h-5 w-5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Ways to help: three trail signs */}
      <section id="help" className="relative bamboo text-white scroll-mt-20">
        <Hills fill="var(--camp-forest)" className="absolute top-0 left-0 -translate-y-[calc(100%-1px)]" />
        <div className="container mx-auto px-4 py-16 md:py-24">
          <Heading sign="Get involved" title={content.help.title} light />
          <div className="grid md:grid-cols-3 gap-8">
            {content.help.items.map((item, i) => (
              <div key={item.title} className="relative pt-6">
                {/* the post the sign hangs on */}
                <span aria-hidden className="absolute left-8 top-0 h-8 w-3 rounded-sm bg-[#8b6f47]" />
                <div className="relative rounded-md bg-camp-cream text-camp-ink p-7 shadow-[0_6px_0_rgba(0,0,0,.25)] h-full flex flex-col">
                  <h3 className="text-3xl font-bold font-serif">{item.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-muted-foreground flex-1">{item.text}</p>
                  <Link href={item.href} className={`${i === 0 ? btnSun : btnLeaf} mt-6 self-start`}>
                    {item.cta} <ArrowRight className="h-5 w-5" aria-hidden />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="paper py-16 md:py-24 scroll-mt-20">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Heading sign="Visit" title={content.contactSection.title} intro={content.contactSection.description} />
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
          <Polaroid
            src="/photos/local-team.jpg"
            alt="Local workers and staff at Camp Moses"
            caption="See you at camp!"
            tilt={2}
            className="max-w-lg w-full mx-auto"
            sizes="(max-width: 1024px) 90vw, 45vw"
          />
        </div>
      </section>

      <NewsletterSection />
    </main>
  )
}
