"use client"

// "Take a walk around the camp": the kubos and gazebo as stops along a path, not a grid of boxes.
import Image from "next/image"
import { useState } from "react"
import { Camera } from "lucide-react"
import { ImageLightbox } from "@/components/image-lightbox"
import { getAllKubos } from "@/lib/content"
import { Heading } from "@/components/field"

type Stop = { n: number; title: string; text: string; image: string; alt: string; galleries: string[] }

const STOPS: Stop[] = [
  {
    n: 1,
    title: "The road in",
    text: "Past the welcome arch of Barangay Candelaria, between rice fields and banana trees.",
    image: "/photos/welcome-candelaria.jpg",
    alt: "The welcome arch on the road into Barangay Candelaria",
    galleries: [],
  },
  {
    n: 2,
    title: "The bamboo bridge",
    text: "Across the pond on a bridge cut and woven by local workers.",
    image: "/photos/bridge-walk.jpg",
    alt: "Visitors walking across the bamboo bridge over the pond",
    galleries: [],
  },
  {
    n: 3,
    title: "The gazebo",
    text: "Out over the water: meals, worship and quiet time together.",
    image: "/kubos/gazebo/gazebo-landscape.jpg",
    alt: "The gazebo over the pond",
    galleries: ["gazebo"],
  },
  {
    n: 4,
    title: "The kubos",
    text: "Three bamboo cottages where families and groups stay the night.",
    image: "/photos/kubo-red-roof.jpg",
    alt: "A bamboo kubo with a red roof",
    galleries: ["kubo-1", "kubo-2", "kubo-3"],
  },
]

export function CampWalk() {
  const kubos = getAllKubos()
  const [images, setImages] = useState<{ src: string; alt: string }[]>([])
  const [open, setOpen] = useState(false)
  const show = (id: string) => {
    const k = kubos.find((x: any) => x.id === id)
    if (!k?.gallery?.length) return
    setImages(k.gallery)
    setOpen(true)
  }

  return (
    <section id="stay" className="paper py-16 md:py-24 scroll-mt-20">
      <div className="container mx-auto px-4">
        <Heading
          sign="Stay with us"
          title="Take a walk around the camp"
          intro="Three bamboo kubos and a gazebo over the pond, for rest, fellowship and time in God's creation."
        />
        <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          {/* the dashed path that joins the stops */}
          <div aria-hidden className="hidden md:block absolute left-[6%] right-[6%] top-7 border-t-[3px] border-dashed border-camp-green/40" />
          <div aria-hidden className="md:hidden absolute left-7 top-4 bottom-4 border-l-[3px] border-dashed border-camp-green/40" />
          {STOPS.map((s) => (
            <li key={s.n} className="relative pl-20 md:pl-0">
              <span className="absolute left-0 top-0 md:relative flex h-14 w-14 items-center justify-center rounded-full bg-camp-green text-white font-serif text-2xl font-bold ring-8 ring-camp-cream">
                {s.n}
              </span>
              <div className="md:mt-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md shadow-md" style={{ transform: `rotate(${s.n % 2 ? -1.2 : 1.2}deg)` }}>
                  <Image src={s.image} alt={s.alt} fill sizes="(max-width: 768px) 90vw, 25vw" className="object-cover" />
                </div>
                <h3 className="mt-5 text-2xl font-bold font-serif text-camp-ink">{s.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-muted-foreground">{s.text}</p>
                {s.galleries.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.galleries.map((id) => {
                      const k = kubos.find((x: any) => x.id === id)
                      return (
                        <button
                          key={id}
                          onClick={() => show(id)}
                          className="inline-flex items-center gap-2 min-h-11 px-4 rounded-md border-2 border-camp-green text-camp-green font-bold hover:bg-camp-green hover:text-white transition-colors"
                        >
                          <Camera className="h-4 w-4" aria-hidden /> {k?.name ?? id}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
      <ImageLightbox images={images} open={open} onOpenChange={setOpen} initialIndex={0} />
    </section>
  )
}
