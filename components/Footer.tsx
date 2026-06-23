'use client'

import Link from 'next/link'
import { Code2, MessageSquare, MessageCircle } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card/50 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold mb-4">Karan</h3>
            <p className="text-muted-foreground">
              Full-stack developer passionate about creating beautiful and functional digital experiences.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link href="#hero" className="transition-colors hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#projects" className="transition-colors hover:text-primary">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="#skills" className="transition-colors hover:text-primary">
                  Skills
                </Link>
              </li>
              <li>
                <Link href="#contact" className="transition-colors hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Follow</h3>
            <div className="flex gap-4">
              <Link
                href="https://github.com/KaranSinghBhandari"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Code2 className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/karan-singh-bhandari-229b63278/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <MessageSquare className="h-5 w-5" />
              </Link>
              <Link
                href="https://www.instagram.com/karan_bhandari05/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <MessageCircle className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between text-muted-foreground text-sm">
          <p>&copy; {currentYear} Karan. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <Link href="#" className="transition-colors hover:text-primary">
              Privacy Policy
            </Link>
            <Link href="#" className="transition-colors hover:text-primary">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
