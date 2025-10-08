"use client"

import { useEffect, useState } from "react"

interface FlameAnimationProps {
  isActive: boolean
  color: string
}

export function FlameAnimation({ isActive, color }: FlameAnimationProps) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; delay: number }>>([])

  useEffect(() => {
    if (isActive) {
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: -20 + Math.random() * 40,
        delay: Math.random() * 0.5,
      }))
      setParticles(newParticles)
    }
  }, [isActive])

  if (!isActive) {
    return (
      <div className="w-24 h-32 mb-4 flex items-end justify-center">
        <div className="text-4xl">🔥</div>
      </div>
    )
  }

  return (
    <div className="relative w-24 h-32 mb-4 flex items-end justify-center">
      {/* Main flame */}
      <div
        className="absolute bottom-0 w-16 h-24 rounded-full blur-xl flicker"
        style={{
          background: `radial-gradient(ellipse at bottom, ${color} 0%, transparent 70%)`,
          opacity: 0.8,
        }}
      />

      {/* Flame particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute bottom-0 w-2 h-2 rounded-full"
          style={{
            left: `calc(50% + ${particle.x}px)`,
            backgroundColor: color,
            animation: `float-up 2s ease-out ${particle.delay}s forwards`,
            opacity: 0.6,
          }}
        />
      ))}

      {/* Flame emoji overlay */}
      <div className="relative text-4xl flicker" style={{ filter: `hue-rotate(${getHueRotation(color)}deg)` }}>
        🔥
      </div>
    </div>
  )
}

function getHueRotation(color: string): number {
  // Simple hue rotation based on color
  const colorMap: Record<string, number> = {
    "#10b981": 120, // green
    "#f97316": 20, // orange
    "#14b8a6": 160, // teal
    "#dc2626": 0, // red
    "#e11d48": 340, // rose
    "#84cc16": 80, // lime
    "#059669": 140, // emerald
    "#f3f4f6": 0, // white
    "#fbbf24": 45, // yellow
    "#a855f7": 270, // purple
    "#facc15": 50, // yellow
    "#e5e7eb": 0, // gray
    "#3b82f6": 220, // blue
  }
  return colorMap[color] || 0
}
