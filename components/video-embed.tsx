"use client"

// Shows YouTube's own thumbnail with a play button and only loads the player when tapped.
// Faster page, and no empty white boxes while several players load at once.
import { useState } from "react"
import { Play } from "lucide-react"

interface VideoEmbedProps {
  videoId?: string
  title: string
  className?: string
  autoplay?: boolean
}

export function VideoEmbed({ videoId = "dQw4w9WgXcQ", title, className = "" }: VideoEmbedProps) {
  const [playing, setPlaying] = useState(false)
  return (
    <div className={`relative w-full aspect-video rounded-lg overflow-hidden shadow-lg bg-camp-forest ${className}`}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 w-full h-full" aria-label={`Play video: ${title}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <span className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-16 w-16 items-center justify-center rounded-full bg-camp-orange text-camp-ink shadow-lg">
            <Play className="h-7 w-7 ml-1" fill="currentColor" aria-hidden />
          </span>
        </button>
      )}
    </div>
  )
}
