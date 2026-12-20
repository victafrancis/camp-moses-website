"use client"

// "Life at camp" photos: tap any photo to see it large, then swipe or use the arrows.
import Image from "next/image"
import { useState } from "react"
import { Expand } from "lucide-react"
import { ImageLightbox } from "@/components/image-lightbox"

export function LifeGallery({ photos }: { photos: { src: string; alt: string }[] }) {
  const [open, setOpen] = useState(false)
  const [start, setStart] = useState(0)

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[9rem] md:auto-rows-[13rem] gap-3 md:gap-4">
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => {
              setStart(i)
              setOpen(true)
            }}
            aria-label={`View photo: ${p.alt}`}
            className={`group relative rounded-xl overflow-hidden bg-camp-cream cursor-zoom-in ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 5 ? "md:col-span-2" : ""}`}
          >
            <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-300" />
            <span className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            <span className="absolute right-2 bottom-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-camp-ink opacity-80 group-hover:opacity-100">
              <Expand className="h-4 w-4" aria-hidden />
            </span>
          </button>
        ))}
      </div>
      <ImageLightbox images={photos} open={open} onOpenChange={setOpen} initialIndex={start} />
    </>
  )
}
