"use client"

import { Button } from "@/components/ui/button"
import { Flame, Atom, Sparkles } from "lucide-react"

interface HeroSectionProps {
  onStartExperiment: () => void
}

export function HeroSection({ onStartExperiment }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-gradient-fire opacity-20 blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-gradient-science opacity-20 blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full bg-gradient-chemistry opacity-20 blur-3xl animate-pulse" />
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto space-y-8">
        <div className="inline-flex items-center gap-3 mb-6">
          <Flame className="w-12 h-12 text-orange-500 pulse-glow" />
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-balance bg-gradient-fire bg-clip-text text-transparent">
            El fuego y los colores de la llama
          </h1>
          <Flame className="w-12 h-12 text-orange-500 pulse-glow" />
        </div>

        <p className="text-xl md:text-2xl lg:text-3xl text-gray-900 font-semibold text-balance max-w-3xl mx-auto leading-relaxed">
          Descubre cómo los elementos químicos pintan el fuego con diferentes colores
        </p>

        <div className="pt-8 space-y-6">
          <Button
            size="lg"
            onClick={onStartExperiment}
            className="text-xl px-10 py-7 bg-gradient-fire hover:opacity-90 text-white font-bold rounded-xl shadow-2xl hover:scale-105 transition-all duration-300 pulse-glow border-2 border-orange-500"
          >
            <Flame className="w-6 h-6 mr-2" />
            ¡Experimentar ahora!
          </Button>

          <div className="flex items-center justify-center gap-8 text-base text-gray-900 font-semibold">
            <div className="flex items-center gap-2">
              <Atom className="w-5 h-5 text-blue-600" />
              <span>13 Elementos</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-600" />
              <span>Experimentos Interactivos</span>
            </div>
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-600" />
              <span>Juegos Educativos</span>
            </div>
          </div>
        </div>

        <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { color: "bg-green-500", label: "Cobre", symbol: "Cu", temp: "Verde esmeralda" },
            { color: "bg-orange-500", label: "Calcio", symbol: "Ca", temp: "Naranja brillante" },
            { color: "bg-red-600", label: "Litio", symbol: "Li", temp: "Rojo carmín" },
            { color: "bg-yellow-400", label: "Sodio", symbol: "Na", temp: "Amarillo intenso" },
          ].map((item, i) => (
            <div
              key={i}
              className="group flex flex-col items-center gap-3 p-5 bg-white/90 backdrop-blur-sm rounded-xl border-4 border-gray-300 hover:border-orange-500 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl"
            >
              <div className={`w-16 h-16 ${item.color} rounded-full pulse-glow relative`}>
                <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">
                  {item.symbol}
                </div>
              </div>
              <div className="text-center">
                <div className="font-bold text-gray-900">{item.label}</div>
                <div className="text-sm text-gray-700 mt-1">{item.temp}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-8 max-w-2xl mx-auto">
          <div className="p-6 rounded-xl bg-white/80 backdrop-blur-sm border-4 border-orange-300">
            <p className="text-base md:text-lg text-gray-900 leading-relaxed font-medium">
              Cuando los átomos se calientan, sus electrones saltan a niveles de energía más altos. Al regresar a su
              estado normal, liberan esa energía en forma de luz de colores específicos. ¡Cada elemento tiene su propia
              firma luminosa!
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
