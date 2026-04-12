"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Resume", href: "/resume" },
  { name: "Gallery", href: "/gallery" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <nav
      aria-label="Main navigation"
      className="fixed top-0 w-full z-40 bg-white/80 dark:bg-navy-800/80 backdrop-blur-md border-b border-pink-100/60 dark:border-white/5"
    >
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">

          {/* Logo - subtle scale + colour shift on hover */}
          <Link
            href="/"
            className="text-2xl font-display font-bold text-primary-pink tracking-tight
                       hover:text-pink-600 hover:scale-105 transition-all duration-200
                       focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-pink focus-visible:ring-offset-2 rounded"
          >
            FT
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`font-medium text-sm transition-colors duration-200
                  ${pathname === item.href
                    ? "text-primary-pink"
                    : "text-text-gray hover:text-primary-pink dark:text-gray-400 dark:hover:text-primary-pink"
                  }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile hamburger - glass style, not solid pink */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl
                       bg-white/60 dark:bg-navy-800/60 backdrop-blur-sm
                       border border-pink-100 dark:border-white/10
                       text-text-gray hover:text-primary-pink
                       hover:border-primary-pink/40 dark:hover:border-primary-pink/40
                       transition-all duration-200"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile dropdown */}
        {isOpen && (
          <div
            id="mobile-menu"
            className="md:hidden py-4 border-t border-pink-100/60 dark:border-white/5 animate-fade-in-down"
          >
            <div className="space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`block px-4 py-2.5 rounded-xl font-medium text-sm transition-colors
                    ${pathname === item.href
                      ? "text-primary-pink bg-pink-50 dark:bg-pink-500/10"
                      : "text-text-gray hover:text-primary-pink hover:bg-pink-50 dark:text-gray-400 dark:hover:text-primary-pink dark:hover:bg-pink-500/10"
                    }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
