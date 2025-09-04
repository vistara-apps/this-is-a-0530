import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Link2, CheckCircle, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const SocialAccountConnect = ({ platform, variant = 'instagram' }) => {
  const { user, connectSocialAccount } = useAuth()
  const [connecting, setConnecting] = useState(false)

  const isConnected = user?.socialAccountTokens?.[platform]

  const platformConfig = {
    instagram: {
      name: 'Instagram',
      icon: '📷',
      description: 'Connect your Instagram account to post ad variations',
      color: 'bg-pink-500'
    },
    tiktok: {
      name: 'TikTok',
      icon: '🎵',
      description: 'Connect your TikTok account to post ad variations',
      color: 'bg-black'
    }
  }

  const config = platformConfig[platform] || platformConfig.instagram

  const handleConnect = async () => {
    setConnecting(true)
    try {
      // Simulate OAuth flow
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Simulate successful connection
      const mockToken = `${platform}_token_${Date.now()}`
      connectSocialAccount(platform, mockToken)
      
      toast.success(`Successfully connected ${config.name}!`)
    } catch (error) {
      toast.error(`Failed to connect ${config.name}`)
    } finally {
      setConnecting(false)
    }
  }

  const handleDisconnect = () => {
    connectSocialAccount(platform, null)
    toast.success(`Disconnected ${config.name}`)
  }

  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-4">
          <div className={`${config.color} text-white p-3 rounded-lg text-2xl`}>
            {config.icon}
          </div>
          <div>
            <h3 className="font-bold text-lg">{config.name}</h3>
            <p className="text-sm text-gray-600 max-w-sm">
              {config.description}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end space-y-2">
          {isConnected ? (
            <>
              <div className="flex items-center space-x-2 text-green-600">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">Connected</span>
              </div>
              <button
                onClick={handleDisconnect}
                className="text-sm text-red-600 hover:text-red-700 transition-ease"
              >
                Disconnect
              </button>
            </>
          ) : (
            <button
              onClick={handleConnect}
              disabled={connecting}
              className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-ease disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {connecting ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <Link2 className="h-4 w-4" />
              )}
              <span>{connecting ? 'Connecting...' : 'Connect'}</span>
            </button>
          )}
        </div>
      </div>

      {!isConnected && (
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
          <div className="flex items-start space-x-2">
            <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
            <p className="text-sm text-yellow-700">
              You'll need to authorize AdRemix to post on your behalf. 
              We recommend using a test account for initial ad testing.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default SocialAccountConnect