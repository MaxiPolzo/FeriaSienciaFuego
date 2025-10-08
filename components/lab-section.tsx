"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FlameAnimation } from "@/components/flame-animation"

interface Material {
  name: string
  formula: string
  color: string
  colorClass: string
  explanation: string
}

const materials: Material[] = [
  {
    name: "Cloruro de cobre",
    formula: "CuCl₂",
    color: "#10b981",
    colorClass: "bg-green-500",
    explanation: "El cobre produce una llama verde esmeralda debido a la excitación de sus electrones al calentarse.",
  },
  {
    name: "Cloruro de calcio",
    formula: "CaCl₂",
    color: "#f97316",
    colorClass: "bg-orange-500",
    explanation: "El calcio emite una llama naranja brillante cuando sus electrones liberan energía en forma de luz.",
  },
  {
    name: "Sulfato de cobre",
    formula: "CuSO₄",
    color: "#14b8a6",
    colorClass: "bg-teal-500",
    explanation: "Similar al cloruro de cobre, produce tonos verde-azulados por la presencia de iones de cobre.",
  },
  {
    name: "Cloruro de estroncio",
    formula: "SrCl₂",
    color: "#dc2626",
    colorClass: "bg-red-600",
    explanation: "El estroncio genera una llama roja carmesí intensa, usado en fuegos artificiales.",
  },
  {
    name: "Cloruro de litio",
    formula: "LiCl",
    color: "#e11d48",
    colorClass: "bg-rose-600",
    explanation: "El litio produce una llama roja carmín brillante característica de este elemento alcalino.",
  },
  {
    name: "Bórax",
    formula: "Na₂B₄O₇",
    color: "#84cc16",
    colorClass: "bg-lime-500",
    explanation: "El boro en el bórax genera una llama verde lima debido a sus transiciones electrónicas.",
  },
  {
    name: "Cable de cobre",
    formula: "Cu",
    color: "#059669",
    colorClass: "bg-emerald-600",
    explanation: "El cobre metálico puro produce una llama verde intensa al oxidarse y calentarse.",
  },
  {
    name: "Cinta de magnesio",
    formula: "Mg",
    color: "#f3f4f6",
    colorClass: "bg-gray-100",
    explanation: "El magnesio arde con una luz blanca brillante e intensa, liberando gran cantidad de energía.",
  },
  {
    name: "Cloruro de sodio",
    formula: "NaCl",
    color: "#fbbf24",
    colorClass: "bg-yellow-400",
    explanation: "El sodio produce una llama amarilla característica, visible incluso en pequeñas cantidades.",
  },
  {
    name: "Cloruro de potasio",
    formula: "KCl",
    color: "#a855f7",
    colorClass: "bg-purple-500",
    explanation:
      "El potasio genera una llama violeta o lila, aunque puede ser difícil de ver a través del amarillo del sodio.",
  },
  {
    name: "Carbonato de sodio",
    formula: "Na₂CO₃",
    color: "#facc15",
    colorClass: "bg-yellow-500",
    explanation: "Similar al cloruro de sodio, produce una llama amarilla intensa por los iones de sodio.",
  },
  {
    name: "Sulfato de magnesio",
    formula: "MgSO₄",
    color: "#e5e7eb",
    colorClass: "bg-gray-200",
    explanation: "El magnesio en esta sal produce una llama blanca brillante al quemarse.",
  },
  {
    name: "Azufre",
    formula: "S",
    color: "#3b82f6",
    colorClass: "bg-blue-500",
    explanation: "El azufre arde con una llama azul característica y produce dióxido de azufre.",
  },
]

export function LabSection() {
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null)
  const [isFlameActive, setIsFlameActive] = useState(false)

  const handleMaterialClick = (material: Material) => {
    setSelectedMaterial(material)
    setIsFlameActive(true)
    setTimeout(() => setIsFlameActive(false), 5000)
  }

  return (
    <section className="relative min-h-screen py-20 px-4">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-balance">🧪 Laboratorio de Llamas</h2>
          <p className="text-lg md:text-xl text-muted-foreground text-balance">
            Haz clic en cada sustancia para ver el color de su llama
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Materials List */}
          <Card className="lg:col-span-1 p-6 bg-card/80 backdrop-blur-sm border-2">
            <h3 className="text-xl font-bold mb-4 text-accent">Materiales disponibles</h3>
            <div className="space-y-2">
              {materials.map((material, index) => (
                <Button
                  key={index}
                  variant={selectedMaterial?.name === material.name ? "default" : "outline"}
                  className="w-full justify-start text-left h-auto py-3 px-4"
                  onClick={() => handleMaterialClick(material)}
                >
                  <div className="flex items-center gap-3 w-full">
                    <div className={`w-4 h-4 rounded-full ${material.colorClass} flex-shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold truncate">{material.name}</div>
                      <div className="text-xs text-muted-foreground font-mono">{material.formula}</div>
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </Card>

          {/* Bunsen Burner and Flame */}
          <Card className="lg:col-span-2 p-8 bg-card/80 backdrop-blur-sm border-2 flex flex-col items-center justify-center min-h-[600px]">
            <div className="relative w-full max-w-md">
              {/* Lab Table */}
              <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-muted to-transparent rounded-lg" />

              {/* Bunsen Burner */}
              <div className="relative flex flex-col items-center">
                <FlameAnimation isActive={isFlameActive} color={selectedMaterial?.color || "#f97316"} />

                {/* Burner Body */}
                <div className="w-16 h-32 bg-gradient-to-b from-muted to-muted-foreground rounded-t-lg relative">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-8 bg-muted-foreground rounded-t-lg" />
                </div>

                {/* Burner Base */}
                <div className="w-32 h-8 bg-muted-foreground rounded-lg" />
              </div>

              {/* Material Info */}
              {selectedMaterial && (
                <Card className="mt-8 p-6 bg-card border-2 border-primary/50">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${selectedMaterial.colorClass} rounded-full flex-shrink-0 flame-glow`} />
                    <div className="flex-1">
                      <h4 className="font-bold text-lg mb-1">{selectedMaterial.name}</h4>
                      <Badge variant="secondary" className="mb-3 font-mono">
                        {selectedMaterial.formula}
                      </Badge>
                      <p className="text-sm text-muted-foreground leading-relaxed">{selectedMaterial.explanation}</p>
                    </div>
                  </div>
                </Card>
              )}

              {!selectedMaterial && (
                <div className="mt-8 text-center text-muted-foreground">
                  <p className="text-lg">Selecciona un material para comenzar el experimento</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
