"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, XCircle, Sparkles } from "lucide-react"

interface Question {
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

const questions: Question[] = [
  {
    question: "¿Qué elemento produce una llama verde esmeralda?",
    options: ["Calcio", "Cobre", "Sodio", "Magnesio"],
    correctAnswer: 1,
    explanation:
      "El cobre (Cu) produce una característica llama verde esmeralda debido a sus transiciones electrónicas.",
  },
  {
    question: "¿Por qué el sodio produce una llama amarilla?",
    options: ["Por el oxígeno", "Por la excitación de sus electrones", "Por el calor del mechero", "Por el azufre"],
    correctAnswer: 1,
    explanation:
      "Cuando los electrones del sodio se excitan por el calor, emiten luz amarilla al regresar a su estado fundamental.",
  },
  {
    question: "¿Qué color produce el potasio?",
    options: ["Violeta o lila", "Verde", "Naranja", "Blanco"],
    correctAnswer: 0,
    explanation: "El potasio produce una llama violeta o lila característica, aunque puede ser difícil de ver.",
  },
  {
    question: "¿Qué elemento se quema con una luz blanca brillante?",
    options: ["Magnesio", "Azufre", "Cobre", "Litio"],
    correctAnswer: 0,
    explanation: "El magnesio arde con una luz blanca extremadamente brillante, liberando gran cantidad de energía.",
  },
  {
    question: "¿Qué gas ayuda a mantener la llama en un mechero Bunsen?",
    options: ["Oxígeno", "Nitrógeno", "Helio", "Dióxido de carbono"],
    correctAnswer: 0,
    explanation: "El oxígeno del aire es esencial para la combustión y mantener la llama del mechero Bunsen.",
  },
]

export function QuizSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [quizCompleted, setQuizCompleted] = useState(false)

  const handleAnswerSelect = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
  }

  const handleSubmit = () => {
    if (selectedAnswer === null) return

    setShowResult(true)
    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizCompleted(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setQuizCompleted(false)
  }

  if (quizCompleted) {
    const percentage = (score / questions.length) * 100

    return (
      <section className="relative min-h-screen py-20 px-4 flex items-center justify-center">
        <Card className="max-w-2xl w-full p-8 bg-card/80 backdrop-blur-sm border-2 text-center">
          <Sparkles className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4">¡Quiz completado!</h2>
          <div className="text-6xl font-bold text-primary mb-4">
            {score}/{questions.length}
          </div>
          <p className="text-xl text-muted-foreground mb-8">
            {percentage >= 80
              ? "¡Excelente trabajo! 🎉"
              : percentage >= 60
                ? "¡Buen intento! 👍"
                : "Sigue practicando 💪"}
          </p>
          <Button size="lg" onClick={handleRestart} className="text-lg px-8">
            Intentar de nuevo
          </Button>
        </Card>
      </section>
    )
  }

  const question = questions[currentQuestion]

  return (
    <section className="relative min-h-screen py-20 px-4 flex items-center justify-center">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">🧪 ¡Pon a prueba tu conocimiento!</h2>
          <p className="text-lg text-muted-foreground">
            Pregunta {currentQuestion + 1} de {questions.length}
          </p>
        </div>

        <Card className="p-8 bg-card/80 backdrop-blur-sm border-2">
          <h3 className="text-2xl font-bold mb-6 text-balance leading-relaxed">{question.question}</h3>

          <div className="space-y-3 mb-6">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index
              const isCorrect = index === question.correctAnswer
              const showCorrect = showResult && isCorrect
              const showIncorrect = showResult && isSelected && !isCorrect

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showResult}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                    showCorrect
                      ? "border-green-500 bg-green-500/20"
                      : showIncorrect
                        ? "border-red-500 bg-red-500/20"
                        : isSelected
                          ? "border-primary bg-primary/20"
                          : "border-border hover:border-primary/50 bg-card"
                  } ${showResult ? "cursor-not-allowed" : "cursor-pointer"}`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        showCorrect
                          ? "border-green-500 bg-green-500"
                          : showIncorrect
                            ? "border-red-500 bg-red-500"
                            : isSelected
                              ? "border-primary bg-primary"
                              : "border-muted-foreground"
                      }`}
                    >
                      {showCorrect && <CheckCircle2 className="w-5 h-5 text-white" />}
                      {showIncorrect && <XCircle className="w-5 h-5 text-white" />}
                      {!showResult && <span className="text-sm font-bold">{String.fromCharCode(65 + index)}</span>}
                    </div>
                    <span className="font-medium">{option}</span>
                  </div>
                </button>
              )
            })}
          </div>

          {showResult && (
            <div
              className={`p-4 rounded-lg mb-6 ${
                selectedAnswer === question.correctAnswer
                  ? "bg-green-500/20 border-2 border-green-500"
                  : "bg-red-500/20 border-2 border-red-500"
              }`}
            >
              <p className="font-medium mb-2">
                {selectedAnswer === question.correctAnswer ? "¡Correcto! ✓" : "Incorrecto ✗"}
              </p>
              <p className="text-sm leading-relaxed">{question.explanation}</p>
            </div>
          )}

          <div className="flex gap-4">
            {!showResult ? (
              <Button onClick={handleSubmit} disabled={selectedAnswer === null} className="flex-1" size="lg">
                Comprobar respuesta
              </Button>
            ) : (
              <Button onClick={handleNext} className="flex-1" size="lg">
                {currentQuestion < questions.length - 1 ? "Siguiente pregunta" : "Ver resultados"}
              </Button>
            )}
          </div>

          <div className="mt-6 flex gap-2 justify-center">
            {questions.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index === currentQuestion ? "bg-primary" : index < currentQuestion ? "bg-primary/50" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}
