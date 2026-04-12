"use client"

import { useState, useEffect, useCallback, useRef } from "react"

interface UseTypewriterOptions {
  strings: string[]
  typeSpeed?: number
  deleteSpeed?: number
  pauseTime?: number
  loop?: boolean
}

export function useTypewriter({
  strings,
  typeSpeed = 50,
  deleteSpeed = 30,
  pauseTime = 1500,
  loop = true,
}: UseTypewriterOptions) {
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [stringIndex, setStringIndex] = useState(0)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const tick = useCallback(() => {
    const currentString = strings[stringIndex]
    if (!currentString) return

    if (isDeleting) {
      setDisplayText(prev => prev.slice(0, -1))
      if (displayText.length === 0) {
        setIsDeleting(false)
        setStringIndex(prev => (prev + 1) % strings.length)
      }
    } else {
      setDisplayText(currentString.slice(0, displayText.length + 1))
      if (displayText.length === currentString.length) {
        if (!loop && stringIndex === strings.length - 1) return
        timeoutRef.current = setTimeout(() => setIsDeleting(true), pauseTime)
        return
      }
    }
  }, [displayText, isDeleting, stringIndex, strings, loop, pauseTime])

  useEffect(() => {
    const speed = isDeleting ? deleteSpeed : typeSpeed
    timeoutRef.current = setTimeout(tick, speed)
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [tick, isDeleting, typeSpeed, deleteSpeed])

  return { displayText, isTyping: !isDeleting }
}
