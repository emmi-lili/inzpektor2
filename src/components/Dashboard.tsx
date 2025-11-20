import { useState, useEffect } from 'react'
import ScoreCard from './ScoreCard'
import StampsGrid from './StampsGrid'
import { Loader2 } from 'lucide-react'

interface DashboardProps {
  walletAddress: string
}

export default function Dashboard({ walletAddress }: DashboardProps) {
  const [score, setScore] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simular carga de datos
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Calcular score basado en stamps (se actualizará cuando cambien los stamps)
    // Por ahora, un valor inicial
    setScore(45)
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 text-primary-500 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-white mb-2">Your Passport</h2>
        <p className="text-gray-400">Manage your identity and build your unique humanity score</p>
      </div>

      <ScoreCard score={score} />

      <StampsGrid onScoreUpdate={setScore} />
    </div>
  )
}

