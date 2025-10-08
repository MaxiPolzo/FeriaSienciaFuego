"use client"

import { MenuHub } from "@/components/menu-hub"
import { FireParticles } from "@/components/fire-particles"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <FireParticles />
      <MenuHub />
    </main>
  )
}
