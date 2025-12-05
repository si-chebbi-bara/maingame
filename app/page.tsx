"use client"

import { useState } from "react"
import { GameScreen } from "@/components/game/game-screen"
import { GameOverScreen } from "@/components/game/game-over-screen"
import { VictoryScreen } from "@/components/game/victory-screen"

export type GameState = "playing" | "gameover" | "victory"

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("playing")
  const [finalScore, setFinalScore] = useState(0)

  const handleGameOver = (score: number) => {
    setFinalScore(score)
    setGameState("gameover")
  }

  const handleVictory = (score: number) => {
    setFinalScore(score)
    setGameState("victory")
  }

  const handleRestart = () => {
    setGameState("playing")
  }

  return (
    <main className="min-h-screen bg-background scanlines relative overflow-hidden">
      {gameState === "playing" && <GameScreen onGameOver={handleGameOver} onVictory={handleVictory} />}
      {gameState === "gameover" && <GameOverScreen score={finalScore} onRestart={handleRestart} />}
      {gameState === "victory" && <VictoryScreen score={finalScore} onRestart={handleRestart} />}
    </main>
  )
}
