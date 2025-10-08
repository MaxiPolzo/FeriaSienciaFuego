"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { RotateCcw, Trophy } from "lucide-react"
import { cn } from "@/lib/utils"

interface MemoryCard {
  id: number
  element: string
  color: string
  flipped: boolean
  matched: boolean
}

const elements = [
  { element: "Cu", color: "bg-green-500", name: "Cobre" },
  { element: "Ca", color: "bg-orange-500", name: "Calcio" },
  { element: "Li", color: "bg-red-600", name: "Litio" },
  { element: "Na", color: "bg-yellow-400", name: "Sodio" },
  { element: "Sr", color: "bg-red-500", name: "Estroncio" },
  { element: "K", color: "bg-purple-500", name: "Potasio" },
  { element: "Mg", color: "bg-white", name: "Magnesio" },
  { element: "B", color: "bg-green-400", name: "Boro" },
]

export function MemoryGame() {
  const [cards, setCards] = useState<MemoryCard[]>([])
  const [flippedIndices, setFlippedIndices] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [matches, setMatches] = useState(0)
  const [isWon, setIsWon] = useState(false)

  useEffect(() => {
    initializeGame()
  }, [])

  const initializeGame = () => {
    const gameCards = [...elements, ...elements]
      .sort(() => Math.random() - 0.5)
      .map((item, index) => ({
        id: index,
        element: item.element,
        color: item.color,
        flipped: false,
        matched: false,
      }))
    setCards(gameCards)
    setFlippedIndices([])
    setMoves(0)
    setMatches(0)
    setIsWon(false)
  }

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].flipped || cards[index].matched) return

    const newCards = [...cards]
    newCards[index].flipped = true
    setCards(newCards)

    const newFlippedIndices = [...flippedIndices, index]
    setFlippedIndices(newFlippedIndices)

    if (newFlippedIndices.length === 2) {
      setMoves(moves + 1)
      const [first, second] = newFlippedIndices
      if (cards[first].element === cards[second].element) {
        setTimeout(() => {
          const updatedCards = [...cards]
          updatedCards[first].matched = true
          updatedCards[second].matched = true
          setCards(updatedCards)
          setFlippedIndices([])
          const newMatches = matches + 1
          setMatches(newMatches)
          if (newMatches === elements.length) {
            setIsWon(true)
          }
        }, 500)
      } else {
        setTimeout(() => {
          const updatedCards = [...cards]
          updatedCards[first].flipped = false
          updatedCards[second].flipped = false
          setCards(updatedCards)
          setFlippedIndices([])
        }, 1000)
      }
    }
  }

  return (
    <section id="memory" className="relative min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-science flex items-center justify-center">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-science bg-clip-text text-transparent">
              Juego de Memoria
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Encuentra las parejas de elementos químicos. ¡Recuerda sus símbolos y colores!
          </p>
        </div>

        <Card className="p-6 md:p-8 glass-effect border-2">
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{moves}</div>
                <div className="text-sm text-muted-foreground">Movimientos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">
                  {matches}/{elements.length}
                </div>
                <div className="text-sm text-muted-foreground">Parejas</div>
              </div>
            </div>
            <Button onClick={initializeGame} variant="outline" className="gap-2 bg-transparent">
              <RotateCcw className="w-4 h-4" />
              Reiniciar
            </Button>
          </div>

          {isWon && (
            <div className="mb-6 p-4 bg-primary/10 border-2 border-primary rounded-lg text-center">
              <p className="text-xl font-bold text-primary">
                ¡Felicidades! Completaste el juego en {moves} movimientos
              </p>
            </div>
          )}

          <div className="grid grid-cols-4 md:grid-cols-8 gap-3 md:gap-4">
            {cards.map((card, index) => (
              <button
                key={card.id}
                onClick={() => handleCardClick(index)}
                disabled={card.matched}
                className={cn(
                  "aspect-square rounded-lg transition-all duration-300 transform hover:scale-105",
                  "border-2 border-border shadow-lg",
                  card.matched && "opacity-50 cursor-not-allowed",
                )}
              >
                <div
                  className={cn(
                    "w-full h-full rounded-lg flex items-center justify-center text-2xl md:text-3xl font-bold transition-all duration-300",
                    card.flipped || card.matched
                      ? `${card.color} text-white shadow-lg`
                      : "bg-gradient-science text-transparent",
                  )}
                >
                  {(card.flipped || card.matched) && card.element}
                </div>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}
