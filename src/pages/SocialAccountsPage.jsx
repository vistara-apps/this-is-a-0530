import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import SocialAccountConnect from '../components/SocialAccountConnect'
import { ArrowLeft, AlertCircle } from 'lucide-react'

const SocialAccountsPage = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please sign in to manage social accounts</h1>
        </div>
      </div>
    )
  }

  const connectedAccounts = Object.keys(user.socialAccountTokens || {}).filter(
    key => user.socialAccountTokens[key]
  )

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center space-x-2 text-text/60 hover:text-text transition-ease mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </button>
          
          <h1 className="text-3xl font-bold mb-2">Social Media Accounts</h1>
          <p className="text-text/60">
            Connect your social media accounts to automatically publish ad variations for testing.
          </p>
        </div>

        {/* Important Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-6 w-6 text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-blue-900 mb-2">Important: Use Test Accounts</h3>
              <p className="text-blue-800 text-sm leading-relaxed">
                We strongly recommend connecting dedicated test accounts rather than your main business accounts. 
                This allows you to safely test ad variations without affecting your primary social media presence.
                You can always manually post winning ads to your main accounts later.
              </p>
            </div>
          </div>
        </div>

        {/* Connection Status */}
        {connectedAccounts.length > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8">
            <p className="text-green-800">
              <strong>Great!</strong> You have {connectedAccounts.length} account(s) connected: {' '}
              {connectedAccounts.map(acc => acc.charAt(0).toUpperCase() + acc.slice(1)).join(', ')}
            </p>
          </div>
        )}

        {/* Social Account Connections */}
        <div className="space-y-6">
          <SocialAccountConnect platform="instagram" variant="instagram" />
          <SocialAccountConnect platform="tiktok" variant="tiktok" />
        </div>

        {/* Next Steps */}
        <div className="mt-12 bg-surface rounded-lg shadow-card p-6">
          <h2 className="text-xl font-bold mb-4">Next Steps</h2>
          <div className="space-y-4 text-sm">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                1
              </div>
              <p>Connect at least one social media account above</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                2
              </div>
              <p>Create a new campaign with your product or service details</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                3
              </div>
              <p>Generate AI-powered ad variations optimized for each platform</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold">
                4
              </div>
              <p>Publish variations automatically and track their performance</p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t">
            <button
              onClick={() => navigate('/campaigns/create')}
              className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary/90 transition-ease"
            >
              Create Your First Campaign
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SocialAccountsPage