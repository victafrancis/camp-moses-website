"use client"

import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ImageLightbox } from "@/components/image-lightbox"
import { ArrowRight } from "lucide-react"
import { getHomeContent, getAllKubos } from "@/lib/content"

export function KuboGallery() {
  const content = getHomeContent()
  const kubos = getAllKubos()

  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [selectedKubo, setSelectedKubo] = useState<any>(null)

  const handleOpenLightbox = (kubo: any) => {
    if (!kubo.gallery || kubo.gallery.length === 0) return
    setSelectedKubo(kubo)
    setLightboxOpen(true)
  }

  return (
    <>
      <section id="kubos" className="py-16 md:py-24 bg-white scroll-mt-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-10 md:mb-14">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-camp-green font-serif leading-tight">
              {content.kubosSection.title}
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">{content.kubosSection.description}</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
            {kubos.map((kubo) => (
              <Card key={kubo.id} className="gap-0 py-0 overflow-hidden rounded-2xl border-[#e4dccb] hover:shadow-lg transition-shadow">
                
                <button
                  onClick={() => handleOpenLightbox(kubo)}
                  className="w-full focus:outline-none"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={kubo.image || "/placeholder.svg"}
                      alt={kubo.name}
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </button>
                <CardContent className="p-3 md:p-5">
                  <h3 className="text-lg md:text-2xl font-bold mb-3 text-camp-ink font-serif">{kubo.name}</h3>
                  <Button
                    onClick={() => handleOpenLightbox(kubo)}
                    className="w-full min-h-12 bg-camp-green hover:bg-camp-forest text-white text-base md:text-lg font-semibold py-2 px-2 md:px-4 rounded-full transition-all flex items-center justify-center gap-1 md:gap-2"
                  >
                    See photos <ArrowRight className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <ImageLightbox images={selectedKubo?.gallery || []} open={lightboxOpen} onOpenChange={setLightboxOpen} initialIndex={0} />
    </>
  )
}
