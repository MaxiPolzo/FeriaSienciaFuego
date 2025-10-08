"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, Check, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface MatchPair {
  element: string
  color: string
  colorName: string
}

const matchPairs: MatchPair[] = [
  { element: "Cobre (Cu)", color: "bg-green-500", colorName: "Verde" },
  { element: "Calcio (Ca)", color: "bg-orange-500", colorName: "Naranja" },
  { element: "Litio (Li)", color: "bg-red-600", colorName: "Rojo carmín" },
  { element: "Sodio (Na)", color: "bg-yellow-400", colorName: "Amarillo" },
  { element: "Estroncio (Sr)", color: "bg-red-500", colorName: "Rojo" },
  { element: "Potasio (K)", color: "bg-purple-500", colorName: "Violeta" },
]

export function MatchingGame() {
  const [selectedElement, setSelectedElement] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [matches, setMatches] = useState<Set<string>>(new Set())
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null)

  const elements = matchPairs.map((p) => p.element).sort(() => Math.random() - 0.5)
  const colors = matchPairs.map((p) => ({ color: p.color, name: p.colorName })).sort(() => Math.random() - 0.5)

  const handleElementClick = (element: string) => {
    if (matches.has(element)) return
    setSelectedElement(element)
    setFeedback(null)
    if (selectedColor) {
      checkMatch(element, selectedColor)
    }
  }

  const handleColorClick = (colorName: string) => {
    if (matches.has(colorName)) return
    setSelectedColor(colorName)
    setFeedback(null)
    if (selectedElement) {
      checkMatch(selectedElement, colorName)
    }
  }

  const checkMatch = (element: string, colorName: string) => {
    const pair = matchPairs.find((p) => p.element === element)
    if (pair && pair.colorName === colorName) {
      setMatches(new Set([...matches, element, colorName]))
      setFeedback({ correct: true, message: "¡Correcto! Excelente trabajo" })
      setTimeout(() => {
        setSelectedElement(null)
        setSelectedColor(null)
        setFeedback(null)
      }, 1500)
    } else {
      setFeedback({ correct: false, message: "Intenta de nuevo" })
      setTimeout(() => {
        setSelectedElement(null)
        setSelectedColor(null)
        setFeedback(null)
      }, 1500)
    }
  }

  const resetGame = () => {
    setMatches(new Set())
    setSelectedElement(null)
    setSelectedColor(null)
    setFeedback(null)
  }

  return (
    <section id="match" className="relative min-h-screen py-20 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-chemistry flex items-center justify-center rotate-slow">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-chemistry bg-clip-text text-transparent">
              Emparejar Elementos
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conecta cada elemento químico con el color de llama que produce
          </p>
        </div>

        <Card className="p-6 md:p-8 glass-effect border-2">
          <div className="flex items-center justify-between mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">
                {matches.size / 2}/{matchPairs.length}
              </div>
              <div className="text-sm text-muted-foreground">Parejas correctas</div>
            </div>
            <Button onClick={resetGame} variant="outline">
              Reiniciar
            </Button>
          </div>

          {feedback && (
            <div
              className={cn(
                "mb-6 p-4 rounded-lg text-center font-semibold flex items-center justify-center gap-2",
                feedback.correct
                  ? "bg-green-500/20 text-green-700 border-2 border-green-500"
                  : "bg-red-500/20 text-red-700 border-2 border-red-500",
              )}
            >
              {feedback.correct ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
              {feedback.message}
            </div>
          )}

          {matches.size === matchPairs.length * 2 && (
            <div className="mb-6 p-4 bg-primary/10 border-2 border-primary rounded-lg text-center">
              <p className="text-xl font-bold text-primary">¡Felicidades! Completaste todas las parejas</p>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-8">
            {/* Elements Column */}
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-center mb-4 text-secondary">Elementos</h3>
              {elements.map((element) => (
                <Button
                  key={element}
                  onClick={() => handleElementClick(element)}
                  disabled={matches.has(element)}
                  variant={selectedElement === element ? "default" : "outline"}
                  className={cn(
                    "w-full h-16 text-lg transition-all duration-300",
                    matches.has(element) && "opacity-50 cursor-not-allowed bg-green-500/20",
                    selectedElement === element && "ring-4 ring-primary pulse-glow",
                  )}
                >
                  {element}
                </Button>
              ))}
            </div>

            {/* Colors Column */}
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-center mb-4 text-accent">Colores de Llama</h3>
              {colors.map(({ color, name }) => (
                <Button
                  key={name}
                  onClick={() => handleColorClick(name)}
                  disabled={matches.has(name)}
                  variant="outline"
                  className={cn(
                    "w-full h-16 text-lg transition-all duration-300 relative overflow-hidden",
                    matches.has(name) && "opacity-50 cursor-not-allowed",
                    selectedColor === name && "ring-4 ring-accent pulse-glow",
                  )}
                >
                  <div className={cn("absolute inset-0 opacity-30", color)} />
                  <span className="relative z-10 font-semibold">{name}</span>
                </Button>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
