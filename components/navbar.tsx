"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"
import { getNavigationContent } from "@/lib/content"

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const navContent = getNavigationContent()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur shadow-sm">
      <nav className="container mx-auto flex h-18 items-center justify-between px-4 md:px-6" aria-label="Main">
        <Link href="/" className="flex items-center gap-3 flex-shrink-0">
          <Image src="/logo/Camp Moses Logo.png" alt="" width={64} height={50} className="h-14 w-auto" priority />
          <span className="text-2xl font-bold font-serif text-primary">{navContent.logo}</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navContent.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-base font-medium text-camp-ink hover:text-camp-green hover:underline underline-offset-8 transition-colors"
            >
              {link.label}
            </Link>
          ))}

          <Button
            asChild
            className="ml-4 h-12 px-6 rounded-md text-base font-bold bg-camp-orange hover:bg-camp-orange text-camp-ink shadow-[0_4px_0_#b5650f] hover:translate-y-[2px] hover:shadow-[0_2px_0_#b5650f] transition-all"
          >
            <Link href={navContent.donateButton.href}>{navContent.donateButton.text}</Link>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" className="h-12 px-3 gap-2 text-camp-ink text-base font-semibold">
              <Menu className="h-7 w-7" />
              Menu
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:w-96 p-0">
            <VisuallyHidden>
              <SheetTitle>Navigation Menu</SheetTitle>
            </VisuallyHidden>
            <div className="flex flex-col h-full">
              <nav className="flex-1 overflow-y-auto px-0 py-6">
                {navContent.navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center px-6 py-4 text-xl font-medium text-camp-ink transition-colors border-l-4 border-transparent hover:border-accent hover:bg-secondary"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Mobile Donate Button - Fixed at Bottom */}
              <div className="border-t border-gray-200 p-4">
                <Button
                  asChild
                  className="w-full rounded-md font-bold bg-camp-orange hover:bg-camp-orange-hover text-camp-ink text-lg h-14 transition-all hover:shadow-lg"
                >
                  <Link href={navContent.donateButton.href} onClick={() => setIsOpen(false)}>
                    {navContent.donateButton.mobileText}
                  </Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
