"use client"

import { useEffect, useRef } from "react"

interface ScrollAnimationProps {
  children: React.ReactNode
  className?: string
  delay?: number
  direction?: "up" | "down" | "left" | "right" | "fade"
}

export function ScrollAnimation({ 
  children, 
  className = "", 
  delay = 0, 
  direction = "up" 
}: ScrollAnimationProps) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("animate-in")
            }, delay)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
      }
    )

    observer.observe(element)
    return () => observer.unobserve(element)
  }, [delay])

  const getInitialClasses = () => {
    const baseClasses = "opacity-0 transition-all duration-700 ease-out"
    
    switch (direction) {
      case "up":
        return `${baseClasses} translate-y-8`
      case "down":
        return `${baseClasses} -translate-y-8`
      case "left":
        return `${baseClasses} translate-x-8`
      case "right":
        return `${baseClasses} -translate-x-8`
      case "fade":
        return baseClasses
      default:
        return `${baseClasses} translate-y-8`
    }
  }

  return (
    <div
      ref={elementRef}
      className={`${getInitialClasses()} ${className}`}
      style={{
        "--animate-in": "opacity-100 translate-x-0 translate-y-0",
      } as React.CSSProperties}
    >
      {children}
    </div>
  )
}