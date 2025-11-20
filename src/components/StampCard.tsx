import { CheckCircle2, Circle, ExternalLink, Sparkles } from 'lucide-react'
import { useState } from 'react'

interface Stamp {
  id: string
  name: string
  description: string
  icon: string
  verified: boolean
  color: string
  category: string
}

interface StampCardProps {
  stamp: Stamp
  onVerify: (id: string) => void
}

const iconMap: Record<string, string> = {
  github: '💻',
  brightid: '✨',
  snapshot: '📊',
  twitter: '🐦',
  ens: '🔗',
  poap: '🎖️'
}

export default function StampCard({ stamp, onVerify }: StampCardProps) {
  const [isVerifying, setIsVerifying] = useState(false)

  const handleVerify = async () => {
    if (stamp.verified) return
    
    setIsVerifying(true)
    // Simular proceso de verificación
    setTimeout(() => {
      onVerify(stamp.id)
      setIsVerifying(false)
    }, 1500)
  }

  return (
    <div className={`relative bg-gradient-to-br ${stamp.color} rounded-xl p-6 border-2 transition-all duration-300 hover:scale-105 hover:shadow-xl ${
      stamp.verified ? 'border-green-500' : 'border-gray-700'
    }`}>
      {stamp.verified && (
        <div className="absolute top-3 right-3">
          <CheckCircle2 className="w-6 h-6 text-green-400" />
        </div>
      )}
      
      <div className="flex items-start space-x-4">
        <div className="text-4xl">{iconMap[stamp.icon] || '📌'}</div>
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h4 className="text-xl font-bold text-white">{stamp.name}</h4>
            {stamp.verified && (
              <Sparkles className="w-4 h-4 text-yellow-400" />
            )}
          </div>
          <p className="text-gray-200 text-sm mb-3">{stamp.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs px-2 py-1 bg-black/20 rounded text-gray-300">
              {stamp.category}
            </span>
            {!stamp.verified && (
              <button
                onClick={handleVerify}
                disabled={isVerifying}
                className="flex items-center space-x-1 px-4 py-2 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-colors text-sm font-medium disabled:opacity-50"
              >
                {isVerifying ? (
                  <>
                    <Circle className="w-4 h-4 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <ExternalLink className="w-4 h-4" />
                    <span>Connect</span>
                  </>
                )}
              </button>
            )}
            {stamp.verified && (
              <div className="flex items-center space-x-1 text-green-400 text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verified</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

