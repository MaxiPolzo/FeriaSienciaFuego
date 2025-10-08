"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Flame, Beaker, Brain, Gamepad2, BookOpen, Trophy, Sparkles, Atom } from "lucide-react"
import { LabSection } from "@/components/lab-section"
import { EducationSection } from "@/components/education-section"
import { MemoryGame } from "@/components/memory-game"
import { MatchingGame } from "@/components/matching-game"
import { QuizSection } from "@/components/quiz-section"
import { ConclusionSection } from "@/components/conclusion-section"

type Section = "menu" | "lab" | "education" | "memory" | "matching" | "quiz" | "conclusion"

export function MenuHub() {
  const [currentSection, setCurrentSection] = useState<Section>("menu")

  if (currentSection === "lab") {
    return (
      <div className="min-h-screen">
        <Button
          onClick={() => setCurrentSection("menu")}
          className="fixed top-4 left-4 z-50 bg-gray-900 text-white hover:bg-gray-800"
        >
          Volver al Menú
        </Button>
        <LabSection />
      </div>
    )
  }

  if (currentSection === "education") {
    return (
      <div className="min-h-screen">
        <Button
          onClick={() => setCurrentSection("menu")}
          className="fixed top-4 left-4 z-50 bg-gray-900 text-white hover:bg-gray-800"
        >
          Volver al Menú
        </Button>
        <EducationSection />
      </div>
    )
  }

  if (currentSection === "memory") {
    return (
      <div className="min-h-screen">
        <Button
          onClick={() => setCurrentSection("menu")}
          className="fixed top-4 left-4 z-50 bg-gray-900 text-white hover:bg-gray-800"
        >
          Volver al Menú
        </Button>
        <MemoryGame />
      </div>
    )
  }

  if (currentSection === "matching") {
    return (
      <div className="min-h-screen">
        <Button
          onClick={() => setCurrentSection("menu")}
          className="fixed top-4 left-4 z-50 bg-gray-900 text-white hover:bg-gray-800"
        >
          Volver al Menú
        </Button>
        <MatchingGame />
      </div>
    )
  }

  if (currentSection === "quiz") {
    return (
      <div className="min-h-screen">
        <Button
          onClick={() => setCurrentSection("menu")}
          className="fixed top-4 left-4 z-50 bg-gray-900 text-white hover:bg-gray-800"
        >
          Volver al Menú
        </Button>
        <QuizSection />
      </div>
    )
  }

  if (currentSection === "conclusion") {
    return (
      <div className="min-h-screen">
        <Button
          onClick={() => setCurrentSection("menu")}
          className="fixed top-4 left-4 z-50 bg-gray-900 text-white hover:bg-gray-800"
        >
          Volver al Menú
        </Button>
        <ConclusionSection onRestart={() => setCurrentSection("menu")} />
      </div>
    )
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-gradient-fire opacity-20 blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-gradient-science opacity-20 blur-3xl animate-pulse" />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 rounded-full bg-gradient-chemistry opacity-20 blur-3xl animate-pulse" />
      </div>

      <div className="relative z-10 text-center max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-4 mb-6">
            <Flame className="w-16 h-16 text-orange-500 pulse-glow" />
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-balance bg-gradient-fire bg-clip-text text-transparent">
              El fuego y los colores de la llama
            </h1>
            <Atom className="w-16 h-16 text-cyan-500 pulse-glow rotate-slow" />
          </div>

          <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 text-balance max-w-4xl mx-auto leading-relaxed">
            Descubre cómo los elementos químicos pintan el fuego con diferentes colores
          </p>

          <div className="max-w-3xl mx-auto p-8 rounded-2xl glass-effect border-2 border-orange-300 bg-white/50">
            <p className="text-lg md:text-xl text-gray-900 leading-relaxed font-medium">
              Cuando los átomos se calientan, sus electrones saltan a niveles de energía más altos. Al regresar a su
              estado normal, liberan esa energía en forma de luz de colores específicos. ¡Cada elemento tiene su propia
              firma luminosa única!
            </p>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
          {/* Laboratorio Virtual */}
          <Card className="group p-8 bg-gradient-to-br from-orange-50 to-red-50 border-4 border-orange-300 hover:border-orange-500 hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-orange-500/50 cursor-pointer">
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="p-6 bg-orange-500 rounded-full pulse-glow">
                  <Beaker className="w-12 h-12 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Laboratorio Virtual</h3>
              <p className="text-gray-800 text-base leading-relaxed">
                Experimenta con 13 elementos químicos diferentes y observa los colores únicos que producen al arder
              </p>
              <Button
                onClick={() => setCurrentSection("lab")}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold text-lg py-6"
              >
                <Flame className="w-5 h-5 mr-2" />
                Ir al Laboratorio
              </Button>
            </div>
          </Card>

          {/* Aprende la Ciencia */}
          <Card className="group p-8 bg-gradient-to-br from-blue-50 to-cyan-50 border-4 border-blue-300 hover:border-blue-500 hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-blue-500/50 cursor-pointer">
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="p-6 bg-blue-500 rounded-full pulse-glow">
                  <BookOpen className="w-12 h-12 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Aprende la Ciencia</h3>
              <p className="text-gray-800 text-base leading-relaxed">
                Descubre cómo funcionan los niveles de energía y por qué cada elemento emite su propio color
              </p>
              <Button
                onClick={() => setCurrentSection("education")}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg py-6"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Explorar Ciencia
              </Button>
            </div>
          </Card>

          {/* Juego de Memoria */}
          <Card className="group p-8 bg-gradient-to-br from-purple-50 to-pink-50 border-4 border-purple-300 hover:border-purple-500 hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 cursor-pointer">
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="p-6 bg-purple-500 rounded-full pulse-glow">
                  <Brain className="w-12 h-12 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Juego de Memoria</h3>
              <p className="text-gray-800 text-base leading-relaxed">
                Pon a prueba tu memoria encontrando pares de elementos y sus colores de llama
              </p>
              <Button
                onClick={() => setCurrentSection("memory")}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold text-lg py-6"
              >
                <Brain className="w-5 h-5 mr-2" />
                Jugar Memoria
              </Button>
            </div>
          </Card>

          {/* Juego de Emparejar */}
          <Card className="group p-8 bg-gradient-to-br from-green-50 to-emerald-50 border-4 border-green-300 hover:border-green-500 hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-green-500/50 cursor-pointer">
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="p-6 bg-green-500 rounded-full pulse-glow">
                  <Gamepad2 className="w-12 h-12 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Emparejar Elementos</h3>
              <p className="text-gray-800 text-base leading-relaxed">
                Conecta cada elemento químico con el color correcto de su llama
              </p>
              <Button
                onClick={() => setCurrentSection("matching")}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold text-lg py-6"
              >
                <Gamepad2 className="w-5 h-5 mr-2" />
                Jugar Emparejar
              </Button>
            </div>
          </Card>

          {/* Quiz Interactivo */}
          <Card className="group p-8 bg-gradient-to-br from-yellow-50 to-amber-50 border-4 border-yellow-300 hover:border-yellow-500 hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-yellow-500/50 cursor-pointer">
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="p-6 bg-yellow-500 rounded-full pulse-glow">
                  <Trophy className="w-12 h-12 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Quiz Interactivo</h3>
              <p className="text-gray-800 text-base leading-relaxed">
                Responde preguntas sobre los colores de las llamas y demuestra tu conocimiento
              </p>
              <Button
                onClick={() => setCurrentSection("quiz")}
                className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-bold text-lg py-6"
              >
                <Trophy className="w-5 h-5 mr-2" />
                Tomar Quiz
              </Button>
            </div>
          </Card>

          {/* Conclusión */}
          <Card className="group p-8 bg-gradient-to-br from-rose-50 to-red-50 border-4 border-rose-300 hover:border-rose-500 hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-rose-500/50 cursor-pointer">
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="p-6 bg-rose-500 rounded-full pulse-glow">
                  <Sparkles className="w-12 h-12 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Reflexión Final</h3>
              <p className="text-gray-800 text-base leading-relaxed">
                Lee sobre la importancia de la química del fuego y los colores en la ciencia
              </p>
              <Button
                onClick={() => setCurrentSection("conclusion")}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-lg py-6"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Ver Conclusión
              </Button>
            </div>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Atom, count: "13", label: "Elementos", color: "text-orange-600", bg: "bg-orange-100" },
            { icon: Gamepad2, count: "4", label: "Juegos", color: "text-purple-600", bg: "bg-purple-100" },
            { icon: Brain, count: "5", label: "Preguntas", color: "text-blue-600", bg: "bg-blue-100" },
            { icon: Sparkles, count: "∞", label: "Diversión", color: "text-pink-600", bg: "bg-pink-100" },
          ].map((stat, i) => (
            <div
              key={i}
              className="p-6 bg-white/80 backdrop-blur-sm rounded-2xl border-4 border-gray-300 shadow-xl hover:scale-105 transition-all"
            >
              <div className={`inline-flex p-4 rounded-full ${stat.bg} mb-3`}>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
              <div className="text-4xl font-bold text-gray-900">{stat.count}</div>
              <div className="text-lg font-semibold text-gray-700">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
