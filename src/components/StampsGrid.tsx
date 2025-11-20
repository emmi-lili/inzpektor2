import { useState } from 'react'
import StampCard from './StampCard'
import { Plus } from 'lucide-react'

interface Stamp {
  id: string
  name: string
  description: string
  icon: string
  verified: boolean
  color: string
  category: string
}

interface StampsGridProps {
  onScoreUpdate: (score: number) => void
}

const availableStamps: Stamp[] = [
  {
    id: 'github',
    name: 'GitHub',
    description: 'Verify your GitHub account and show commit history',
    icon: 'github',
    verified: false,
    color: 'from-gray-700 to-gray-900',
    category: 'Developer'
  },
  {
    id: 'brightid',
    name: 'BrightID',
    description: 'Connect your BrightID for unique identity verification',
    icon: 'brightid',
    verified: false,
    color: 'from-purple-600 to-purple-800',
    category: 'Identity'
  },
  {
    id: 'snapshot',
    name: 'Snapshot',
    description: 'Show your participation in DAO governance',
    icon: 'snapshot',
    verified: false,
    color: 'from-blue-500 to-blue-700',
    category: 'Governance'
  },
  {
    id: 'twitter',
    name: 'Twitter',
    description: 'Verify your Twitter account and activity',
    icon: 'twitter',
    verified: false,
    color: 'from-sky-400 to-sky-600',
    category: 'Social'
  },
  {
    id: 'ens',
    name: 'ENS',
    description: 'Link your Ethereum Name Service domain',
    icon: 'ens',
    verified: false,
    color: 'from-indigo-500 to-indigo-700',
    category: 'Blockchain'
  },
  {
    id: 'poap',
    name: 'POAP',
    description: 'Display your Proof of Attendance Protocol badges',
    icon: 'poap',
    verified: false,
    color: 'from-pink-500 to-pink-700',
    category: 'NFT'
  }
]

export default function StampsGrid({ onScoreUpdate }: StampsGridProps) {
  const [stamps, setStamps] = useState<Stamp[]>(availableStamps)

  const handleVerify = (id: string) => {
    setStamps(stamps.map(stamp => 
      stamp.id === id ? { ...stamp, verified: true } : stamp
    ))
    
    // Calcular nuevo score
    const verifiedCount = stamps.filter(s => s.id === id ? true : s.verified).length + 1
    const newScore = Math.min(100, verifiedCount * 15)
    onScoreUpdate(newScore)
  }

  const verifiedStamps = stamps.filter(s => s.verified)
  const unverifiedStamps = stamps.filter(s => !s.verified)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-white">Your Stamps</h3>
        <div className="text-sm text-gray-400">
          {verifiedStamps.length} of {stamps.length} verified
        </div>
      </div>

      {verifiedStamps.length > 0 && (
        <div>
          <h4 className="text-lg font-semibold text-gray-300 mb-4">Verified Stamps</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {verifiedStamps.map(stamp => (
              <StampCard
                key={stamp.id}
                stamp={stamp}
                onVerify={handleVerify}
              />
            ))}
          </div>
        </div>
      )}

      {unverifiedStamps.length > 0 && (
        <div>
          <h4 className="text-lg font-semibold text-gray-300 mb-4">Available Stamps</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {unverifiedStamps.map(stamp => (
              <StampCard
                key={stamp.id}
                stamp={stamp}
                onVerify={handleVerify}
              />
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 p-6 bg-gray-800/50 rounded-xl border border-gray-700 border-dashed">
        <div className="flex items-center justify-center space-x-3 text-gray-400">
          <Plus className="w-5 h-5" />
          <span>More stamps coming soon</span>
        </div>
      </div>
    </div>
  )
}

