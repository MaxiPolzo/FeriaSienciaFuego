"use client"

import { Card } from "@/components/ui/card"
import { Atom, Zap, Lightbulb } from "lucide-react"

export function EducationSection() {
  return (
    <section className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-balance">¿Por qué sucede esto?</h2>
          <p className="text-lg md:text-xl text-muted-foreground text-balance max-w-3xl mx-auto leading-relaxed">
            La ciencia detrás de los colores de la llama
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="p-6 bg-card/80 backdrop-blur-sm border-2 hover:border-primary/50 transition-colors">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                <Atom className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">1. Calentamiento</h3>
              <p className="text-muted-foreground leading-relaxed">
                Cuando un elemento se calienta en la llama, sus átomos absorben energía térmica.
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-card/80 backdrop-blur-sm border-2 hover:border-accent/50 transition-colors">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
                <Zap className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold">2. Excitación</h3>
              <p className="text-muted-foreground leading-relaxed">
                Los electrones saltan a niveles de energía más altos, quedando en un estado "excitado".
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-card/80 backdrop-blur-sm border-2 hover:border-secondary/50 transition-colors">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center">
                <Lightbulb className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold">3. Emisión de luz</h3>
              <p className="text-muted-foreground leading-relaxed">
                Al regresar a su nivel original, liberan energía en forma de fotones de luz de colores específicos.
              </p>
            </div>
          </Card>
        </div>

        <Card className="p-8 bg-card/80 backdrop-blur-sm border-2">
          <div className="flex flex-col items-center gap-8">
            <h3 className="text-2xl font-bold text-center">Niveles de energía electrónica</h3>

            <div className="w-full max-w-2xl">
              <svg viewBox="0 0 400 300" className="w-full h-auto">
                {/* Nucleus */}
                <circle cx="200" cy="150" r="20" fill="currentColor" className="text-primary" />
                <text x="200" y="155" textAnchor="middle" className="fill-primary-foreground text-xs font-bold">
                  Núcleo
                </text>

                {/* Energy levels */}
                {[60, 90, 120, 150].map((radius, i) => (
                  <g key={i}>
                    <circle
                      cx="200"
                      cy="150"
                      r={radius}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      className="text-muted-foreground"
                    />
                    <text x="200 + radius" y="150" className="fill-muted-foreground text-xs" dx="5">
                      E{i + 1}
                    </text>
                  </g>
                ))}

                {/* Electron */}
                <circle cx="260" cy="150" r="6" fill="currentColor" className="text-accent">
                  <animate attributeName="cy" values="150;90;150" dur="3s" repeatCount="indefinite" />
                  <animate attributeName="cx" values="260;290;260" dur="3s" repeatCount="indefinite" />
                </circle>

                {/* Photon */}
                <g>
                  <circle cx="290" cy="90" r="4" fill="currentColor" className="text-yellow-400">
                    <animate attributeName="opacity" values="0;1;1;0" dur="3s" repeatCount="indefinite" />
                  </circle>
                  <text x="300" y="90" className="fill-yellow-400 text-xs font-bold">
                    <animate attributeName="opacity" values="0;1;1;0" dur="3s" repeatCount="indefinite" />
                    Fotón (luz)
                  </text>
                </g>

                {/* Arrows */}
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <polygon points="0 0, 10 3, 0 6" fill="currentColor" className="text-accent" />
                  </marker>
                </defs>
              </svg>
            </div>

            <div className="grid md:grid-cols-2 gap-6 w-full">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-accent font-bold">↑</span>
                </div>
                <div>
                  <h4 className="font-bold mb-1">Absorción de energía</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    El electrón absorbe energía y salta a un nivel superior
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-yellow-400/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-yellow-400 font-bold">↓</span>
                </div>
                <div>
                  <h4 className="font-bold mb-1">Emisión de luz</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Al regresar, libera un fotón con un color específico
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-muted/50 p-6 rounded-lg w-full">
              <p className="text-center text-sm leading-relaxed">
                <span className="font-bold text-primary">Cada elemento tiene niveles de energía únicos</span>, por eso
                cada uno produce un color diferente. Es como una huella digital luminosa que nos permite identificar los
                elementos presentes en una muestra.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
