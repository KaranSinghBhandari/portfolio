'use client'

import { useState, useEffect } from 'react'

const roles = [
  'Full Stack Developer',
  'Problem Solver',
  'Tech Innovator',
]

export function TypingEffect() {
  const [displayedText, setDisplayedText] = useState('')
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[currentRoleIndex]
    const typingSpeed = isDeleting ? 50 : 100
    const delayBetweenRoles = 3000

    let timer: NodeJS.Timeout

    if (!isDeleting && displayedText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), delayBetweenRoles)
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false)
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
    } else {
      timer = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting ? prev.slice(0, -1) : currentRole.slice(0, prev.length + 1)
        )
      }, typingSpeed)
    }

    return () => clearTimeout(timer)
  }, [displayedText, currentRoleIndex, isDeleting])

  return (
    <span className="inline-block min-h-[1.5em] font-semibold text-primary">
      {displayedText}
      <span className="ml-1 inline-block h-8 w-0.5 animate-blink bg-primary" />
    </span>
  )
}
