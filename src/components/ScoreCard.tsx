import { TrendingUp, Shield, Award } from 'lucide-react'

interface ScoreCardProps {
  score: number
}

export default function ScoreCard({ score }: ScoreCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'from-green-500 to-emerald-600'
    if (score >= 50) return 'from-blue-500 to-cyan-600'
    if (score >= 30) return 'from-yellow-500 to-orange-600'
    return 'from-red-500 to-pink-600'
  }

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent'
    if (score >= 50) return 'Good'
    if (score >= 30) return 'Fair'
    return 'Low'
  }

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 shadow-2xl">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="w-6 h-6 text-primary-400" />
            <h3 className="text-2xl font-bold text-white">Unique Humanity Score</h3>
          </div>
          <div className="flex items-end space-x-4 mb-6">
            <div className={`text-6xl font-bold bg-gradient-to-r ${getScoreColor(score)} bg-clip-text text-transparent`}>
              {score}
            </div>
            <div className="pb-2">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r ${getScoreColor(score)} text-white`}>
                {getScoreLabel(score)}
              </span>
            </div>
          </div>
          <p className="text-gray-400 text-sm">
            Your score is calculated based on verified stamps from various platforms. 
            Connect more services to increase your score.
          </p>
        </div>
        
        <div className="space-y-4">
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <span className="text-gray-300 font-medium">Progress</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
              <div 
                className={`h-2 rounded-full bg-gradient-to-r ${getScoreColor(score)} transition-all duration-500`}
                style={{ width: `${score}%` }}
              />
            </div>
            <p className="text-xs text-gray-400">{score}% of maximum score</p>
          </div>
          
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-yellow-400" />
              <div>
                <p className="text-gray-300 font-medium">Next Level</p>
                <p className="text-xs text-gray-400">Keep adding stamps</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

