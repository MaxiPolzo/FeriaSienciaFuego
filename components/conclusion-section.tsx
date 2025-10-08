"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Flame, RotateCcw } from "lucide-react"

interface ConclusionSectionProps {
  onRestart: () => void
}

export function ConclusionSection({ onRestart }: ConclusionSectionProps) {
  return (
    <section className="relative min-h-screen py-20 px-4 flex items-center justify-center bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-4xl w-full">
        <Card className="p-12 bg-card/80 backdrop-blur-sm border-2 text-center">
          <div className="flex justify-center gap-4 mb-8">
            <Flame className="w-12 h-12 text-red-500 animate-pulse" />
            <Flame className="w-12 h-12 text-orange-500 animate-pulse" style={{ animationDelay: "0.2s" }} />
            <Flame className="w-12 h-12 text-yellow-500 animate-pulse" style={{ animationDelay: "0.4s" }} />
            <Flame className="w-12 h-12 text-green-500 animate-pulse" style={{ animationDelay: "0.6s" }} />
            <Flame className="w-12 h-12 text-blue-500 animate-pulse" style={{ animationDelay: "0.8s" }} />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Conclusión</h2>

          <div className="max-w-2xl mx-auto space-y-6 mb-8">
            <p className="text-xl md:text-2xl leading-relaxed text-balance">
              <span className="font-bold text-primary">El fuego revela los secretos ocultos de los elementos.</span>
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed text-balance">
              Cada color nos cuenta una historia de energía, luz y ciencia. Los electrones que saltan entre niveles de
              energía son como pequeños artistas que pintan el fuego con los colores del arcoíris.
            </p>

            <div className="grid md:grid-cols-3 gap-4 pt-6">
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="text-3xl mb-2">🔬</div>
                <p className="text-sm font-medium">Cada elemento tiene su firma luminosa única</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="text-3xl mb-2">⚡</div>
                <p className="text-sm font-medium">La energía se transforma en luz de colores</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="text-3xl mb-2">🌈</div>
                <p className="text-sm font-medium">La ciencia nos muestra la belleza de la naturaleza</p>
              </div>
            </div>
          </div>

          <Button size="lg" onClick={onRestart} className="text-lg px-8 py-6 bg-primary hover:bg-primary/90">
            <RotateCcw className="w-5 h-5 mr-2" />
            Reiniciar experiencia
          </Button>

          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Creado para la Feria de Ciencias • Aprende, experimenta y descubre
            </p>
          </div>
        </Card>
      </div>
    </section>
  )
}
