"use client"

import type React from "react"

import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  // Bot guard: real people take a few seconds and never fill the hidden "website" field.
  const shownAt = useRef(Date.now())
  const [website, setWebsite] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatusMessage(null)
    setErrorMessage(null)

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website, t: Date.now() - shownAt.current }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        setErrorMessage(data?.error || "We couldn’t subscribe you right now. Please try again.")
        return
      }

      setStatusMessage("Thanks for joining the Camp Moses community! Watch your inbox for updates.")
      setEmail("")
    } catch (error) {
      console.error("Subscribe error:", error)
      setErrorMessage("We couldn’t subscribe you right now. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="updates" className="py-16 md:py-24 bg-camp-cream scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <Mail className="w-12 h-12 mx-auto mb-6 text-camp-green" aria-hidden />
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-camp-green font-serif">Be part of the story</h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Get short updates from Camp Moses a few times a year: news, photos, prayer requests and ways to help.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <Input
              type="email"
              placeholder="Your email address"
              aria-label="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-14 text-lg md:text-lg bg-white px-4 sm:flex-1"
            />
            <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
              <label>
                Leave this empty
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </label>
            </div>
            <Button
              type="submit"
              className="h-14 px-8 rounded-full bg-camp-orange hover:bg-camp-orange-hover text-camp-ink text-lg font-semibold whitespace-nowrap"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Subscribing..." : "Get Camp Updates"}
            </Button>
          </form>

          {statusMessage ? (
            <p className="text-base text-green-700 mt-4 border border-green-200 bg-green-50 px-3 py-2 rounded-md">
              {statusMessage}
            </p>
          ) : null}
          {errorMessage ? (
            <p className="text-base text-destructive mt-4 border border-destructive/30 bg-destructive/10 px-3 py-2 rounded-md">
              {errorMessage}
            </p>
          ) : null}

          <p className="text-base text-muted-foreground mt-4">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </div>
    </section>
  )
}
