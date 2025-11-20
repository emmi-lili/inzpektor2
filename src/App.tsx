import { useState } from 'react'
import Dashboard from './components/Dashboard'
import Header from './components/Header'
import './App.css'

function App() {
  const [isConnected, setIsConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState<string>('')

  const handleConnect = () => {
    // Simulación de conexión de wallet
    const mockAddress = '0x' + Array.from({ length: 40 }, () => 
      Math.floor(Math.random() * 16).toString(16)
    ).join('')
    setWalletAddress(mockAddress)
    setIsConnected(true)
  }

  const handleDisconnect = () => {
    setWalletAddress('')
    setIsConnected(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Header 
        isConnected={isConnected}
        walletAddress={walletAddress}
        onConnect={handleConnect}
        onDisconnect={handleDisconnect}
      />
      <main className="container mx-auto px-4 py-8">
        {isConnected ? (
          <Dashboard walletAddress={walletAddress} />
        ) : (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="text-center space-y-6">
              <h1 className="text-5xl font-bold text-white mb-4">
                Welcome to Passport
              </h1>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl">
                Connect your wallet to view your unique humanity score and manage your identity stamps
              </p>
              <button
                onClick={handleConnect}
                className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Connect Wallet
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App

