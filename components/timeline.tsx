"use client"

import { VideoEmbed } from "./video-embed"
import { getTimelineContent } from "@/lib/content"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { ImageIcon } from "lucide-react"

interface TimelineEvent {
  year: string
  title: string
  description: string
  videoId?: string
  gallerySlug?: string
  thumbnailImage?: string
}

export function Timeline() {
  const { title, description, events } = getTimelineContent()

  return (
    <section id="timeline" className="py-16 md:py-24 bg-white scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-camp-green font-serif leading-tight">{title}</h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">{description}</p>
        </div>

        <div className="max-w-5xl mx-auto">
          {events.map((event, index) => (
            <article key={index} className="relative pl-8 pb-12 border-l-2 camp-border-brown last:pb-0">
              {/* Timeline dot */}
              <div className="absolute left-[-11px] top-1 w-5 h-5 rounded-full bg-camp-orange border-4 border-white" />

              {/* Words on the left, the video or photo beside them on wider screens */}
              <div className="md:grid md:grid-cols-[minmax(0,1fr)_20rem] md:gap-8 md:items-start">
              <div>
              <time className="text-camp-green font-bold text-xl mb-1 block">{event.year}</time>
              <h3 className="text-2xl md:text-3xl font-bold mb-3 text-camp-ink font-serif">{event.title}</h3>
              <p className="text-lg text-muted-foreground mb-5 md:mb-0 leading-relaxed">{event.description}</p>
              </div>
              <div>

              {event.gallerySlug ? (
                <>
                  {event.thumbnailImage && (
                    <Link href={`/gallery/${event.gallerySlug}`} className="block mb-4 overflow-hidden rounded-lg">
                      <div className="relative aspect-video w-full group cursor-pointer">
                        {/* Image thumbnail that links to gallery */}
                        <Image
                          src={event.thumbnailImage || "/placeholder.svg"}
                          alt={event.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                      </div>
                    </Link>
                  )}
                  <Button asChild className="h-12 px-6 rounded-full text-base font-semibold bg-camp-green hover:bg-camp-forest text-white">
                    <Link href={`/gallery/${event.gallerySlug}`}>
                      <ImageIcon className="mr-2 h-4 w-4" />
                      See photos
                    </Link>
                  </Button>
                </>
              ) : event.videoId ? (
                <VideoEmbed videoId={event.videoId} title={event.title} />
              ) : event.thumbnailImage ? (
                // Whole photo at its own shape, so nothing (like a face) gets cropped off
                <Image
                  src={event.thumbnailImage}
                  alt={event.title}
                  width={640}
                  height={491}
                  className="w-full h-auto rounded-lg"
                />
              ) : null}
              </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
