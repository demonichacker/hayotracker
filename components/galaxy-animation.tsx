"use client"

import { useEffect, useRef } from "react"
import { useTheme } from "@/contexts/theme-context"

interface Star {
  x: number
  y: number
  size: number
  opacity: number
  twinkleSpeed: number
  twinklePhase: number
}

interface Planet {
  x: number
  y: number
  angle: number
  orbitRadius: number
  speed: number
  size: number
}

export function GalaxyAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const starsRef = useRef<Star[]>([])
  const planetRef = useRef<Planet>()
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    const initializeStars = () => {
      const starCount = theme === "dark" ? 150 : 80
      starsRef.current = Array.from({ length: starCount }, () => ({
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        size: Math.random() * (theme === "dark" ? 2.5 : 1.5) + 0.5,
        opacity: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.01,
        twinklePhase: Math.random() * Math.PI * 2,
      }))
    }

    const initializePlanet = () => {
      const centerX = canvas.offsetWidth / 2
      const centerY = canvas.offsetHeight / 2
      planetRef.current = {
        x: centerX,
        y: centerY,
        angle: 0,
        orbitRadius: Math.min(canvas.offsetWidth, canvas.offsetHeight) * 0.3,
        speed: 0.005,
        size: theme === "dark" ? 12 : 8,
      }
    }

    const drawStar = (star: Star, time: number) => {
      const twinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.3 + 0.7
      const currentOpacity = star.opacity * twinkle

      if (theme === "dark") {
        // Dark mode: bright white/blue stars with glow
        const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.size * 2)
        gradient.addColorStop(0, `rgba(255, 255, 255, ${currentOpacity})`)
        gradient.addColorStop(0.5, `rgba(200, 220, 255, ${currentOpacity * 0.6})`)
        gradient.addColorStop(1, `rgba(200, 220, 255, 0)`)

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size * 2, 0, Math.PI * 2)
        ctx.fill()

        // Core star
        ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size * 0.5, 0, Math.PI * 2)
        ctx.fill()
      } else {
        // Light mode: subtle red stars to match theme
        const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.size * 1.5)
        gradient.addColorStop(0, `rgba(239, 68, 68, ${currentOpacity * 0.8})`)
        gradient.addColorStop(0.5, `rgba(220, 38, 38, ${currentOpacity * 0.4})`)
        gradient.addColorStop(1, `rgba(220, 38, 38, 0)`)

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size * 1.5, 0, Math.PI * 2)
        ctx.fill()

        // Core star
        ctx.fillStyle = `rgba(239, 68, 68, ${currentOpacity * 0.9})`
        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size * 0.3, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const drawPlanet = (planet: Planet, time: number) => {
      const centerX = canvas.offsetWidth / 2
      const centerY = canvas.offsetHeight / 2

      // Update planet position
      planet.angle += planet.speed
      planet.x = centerX + Math.cos(planet.angle) * planet.orbitRadius
      planet.y = centerY + Math.sin(planet.angle) * planet.orbitRadius * 0.6 // Elliptical orbit

      if (theme === "dark") {
        // Dark mode: bright reddish planet with glow
        const gradient = ctx.createRadialGradient(planet.x, planet.y, 0, planet.x, planet.y, planet.size * 2)
        gradient.addColorStop(0, "rgba(255, 100, 80, 0.9)")
        gradient.addColorStop(0.3, "rgba(255, 60, 40, 0.7)")
        gradient.addColorStop(0.6, "rgba(200, 50, 30, 0.4)")
        gradient.addColorStop(1, "rgba(200, 50, 30, 0)")

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(planet.x, planet.y, planet.size * 2, 0, Math.PI * 2)
        ctx.fill()

        // Planet surface with subtle texture
        const surfaceGradient = ctx.createRadialGradient(
          planet.x - planet.size * 0.3,
          planet.y - planet.size * 0.3,
          0,
          planet.x,
          planet.y,
          planet.size,
        )
        surfaceGradient.addColorStop(0, "rgba(255, 120, 100, 1)")
        surfaceGradient.addColorStop(0.7, "rgba(200, 60, 40, 1)")
        surfaceGradient.addColorStop(1, "rgba(150, 30, 20, 1)")

        ctx.fillStyle = surfaceGradient
        ctx.beginPath()
        ctx.arc(planet.x, planet.y, planet.size, 0, Math.PI * 2)
        ctx.fill()
      } else {
        // Light mode: subtle reddish planet
        const gradient = ctx.createRadialGradient(planet.x, planet.y, 0, planet.x, planet.y, planet.size * 1.5)
        gradient.addColorStop(0, "rgba(255, 150, 130, 0.6)")
        gradient.addColorStop(0.5, "rgba(255, 100, 80, 0.3)")
        gradient.addColorStop(1, "rgba(255, 100, 80, 0)")

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(planet.x, planet.y, planet.size * 1.5, 0, Math.PI * 2)
        ctx.fill()

        // Planet surface
        const surfaceGradient = ctx.createRadialGradient(
          planet.x - planet.size * 0.3,
          planet.y - planet.size * 0.3,
          0,
          planet.x,
          planet.y,
          planet.size,
        )
        surfaceGradient.addColorStop(0, "rgba(255, 180, 160, 0.8)")
        surfaceGradient.addColorStop(0.7, "rgba(220, 120, 100, 0.7)")
        surfaceGradient.addColorStop(1, "rgba(180, 80, 60, 0.6)")

        ctx.fillStyle = surfaceGradient
        ctx.beginPath()
        ctx.arc(planet.x, planet.y, planet.size, 0, Math.PI * 2)
        ctx.fill()
      }

      // Add subtle orbit trail
      if (theme === "dark") {
        ctx.strokeStyle = "rgba(255, 100, 80, 0.1)"
      } else {
        ctx.strokeStyle = "rgba(255, 150, 130, 0.2)"
      }
      ctx.lineWidth = 1
      ctx.setLineDash([5, 10])
      ctx.beginPath()
      ctx.ellipse(centerX, centerY, planet.orbitRadius, planet.orbitRadius * 0.6, 0, 0, Math.PI * 2)
      ctx.stroke()
      ctx.setLineDash([])
    }

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)

      // Draw stars
      starsRef.current.forEach((star) => drawStar(star, time))

      // Draw planet
      if (planetRef.current) {
        drawPlanet(planetRef.current, time)
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    resizeCanvas()
    initializeStars()
    initializePlanet()
    animate(0)

    const handleResize = () => {
      resizeCanvas()
      initializeStars()
      initializePlanet()
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{
        width: "100%",
        height: "100%",
        opacity: theme === "dark" ? 0.8 : 0.4,
      }}
    />
  )
}
