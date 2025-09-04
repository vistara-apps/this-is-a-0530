import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useAPI } from '../contexts/APIContext'
import GeneratedAdCard from '../components/GeneratedAdCard'
import PublishButton from '../components/PublishButton'
import { ArrowLeft, BarChart3, Calendar, Target } from 'lucide-react'
import toast from 'react-hot-toast'

const CampaignDetailsPage = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const { postToSocialMedia, getPerformanceMetrics } = useAPI()
  const navigate = useNavigate()
  
  const [campaign, setCampaign] = useState(null)
  const [loading, setLoading] = useState(true)
  const [publishingIds, setPublishingIds] = useState(new Set())

  useEffect(() => {
    // Load campaign from localStorage
    const savedCampaigns = JSON.parse(localStorage.getItem('adremix_campaigns') || '[]')
    const foundCampaign = savedCampaigns.find(c => c.campaignId === id)
    
    if (foundCampaign) {
      setCampaign(foundCampaign)
    }
    setLoading(false)
  }, [id])

  const handlePublishVariation = async (variation) => {
    if (!user?.socialAccountTokens?.[variation.platform]) {
      toast.error(`Please connect your ${variation.platform} account first`)
      navigate('/social-accounts')
      return
    }

    setPublishingIds(prev => new Set([...prev, variation.variationId]))

    try {
      const result = await postToSocialMedia(variation, variation.platform)
      
      // Update the variation with post ID
      const updatedVariation = {
        ...variation,
        postId: result.postId,
        postStatus: 'published',
        publishedAt: new Date().toISOString()
      }

      // Update campaign in localStorage
      const savedCampaigns = JSON.parse(localStorage.getItem('adremix_campaigns') || '[]')
      const updatedCampaigns = savedCampaigns.map(c => {
        if (c.campaignId === id) {
          return {
            ...c,
            variations: c.variations.map(v => 
              v.variationId === variation.variationId ? updatedVariation : v
            )
          }
        }
        return c
      })
      
      localStorage.setItem('adremix_campaigns', JSON.stringify(updatedCampaigns))
      setCampaign(prev => ({
        ...prev,
        variations: prev.variations.map(v => 
          v.variationId === variation.variationId ? updatedVariation : v
        )
      }))

      toast.success(`Successfully published to ${variation.platform}!`)

      // Simulate getting performance metrics after a delay
      setTimeout(async () => {
        try {
          const metrics = await getPerformanceMetrics(result.postId, variation.platform)
          
          const metricsUpdatedVariation = {
            ...updatedVariation,
            performanceMetrics: metrics
          }

          // Update with performance metrics
          const latestCampaigns = JSON.parse(localStorage.getItem('adremix_campaigns') || '[]')
          const finalUpdatedCampaigns = latestCampaigns.map(c => {
            if (c.campaignId === id) {
              return {
                ...c,
                variations: c.variations.map(v => 
                  v.variationId === variation.variationId ? metricsUpdatedVariation : v
                )
              }
            }
            return c
          })
          
          localStorage.setItem('adremix_campaigns', JSON.stringify(finalUpdatedCampaigns))
          setCampaign(prev => ({
            ...prev,
            variations: prev.variations.map(v => 
              v.variationId === variation.variationId ? metricsUpdatedVariation : v
            )
          }))
        } catch (error) {
          console.error('Failed to fetch performance metrics:', error)
        }
      }, 3000)

    } catch (error) {
      toast.error(`Failed to publish to ${variation.platform}`)
    } finally {
      setPublishingIds(prev => {
        const newSet = new Set(prev)
        newSet.delete(variation.variationId)
        return newSet
      })
    }
  }

  const handlePublishAll = async () => {
    const unpublishedVariations = campaign.variations.filter(v => !v.postId)
    
    for (const variation of unpublishedVariations) {
      await handlePublishVariation(variation)
      // Add delay between posts to avoid rate limits
      await new Promise(resolve => setTimeout(resolve, 2000))
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!campaign) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Campaign not found</h1>
          <button 
            onClick={() => navigate('/dashboard')}
            className="bg-primary text-white px-6 py-3 rounded-md"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  const publishedCount = campaign.variations.filter(v => v.postId).length
  const totalEngagement = campaign.variations.reduce((acc, v) => 
    acc + (v.performanceMetrics?.views || 0) + (v.performanceMetrics?.likes || 0), 0)

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center space-x-2 text-text/60 hover:text-text transition-ease mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </button>
          
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Campaign Details</h1>
              <p className="text-text/60">{campaign.inputPrompt}</p>
            </div>
            
            <div className="mt-4 lg:mt-0">
              {publishedCount < campaign.variations.length && (
                <PublishButton
                  onClick={handlePublishAll}
                  disabled={Object.keys(user?.socialAccountTokens || {}).length === 0}
                >
                  Publish All Variations
                </PublishButton>
              )}
            </div>
          </div>
        </div>

        {/* Campaign Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-surface rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Variations</p>
                <p className="text-2xl font-bold">{campaign.variations.length}</p>
              </div>
              <Target className="h-8 w-8 text-primary" />
            </div>
          </div>

          <div className="bg-surface rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Published</p>
                <p className="text-2xl font-bold">{publishedCount}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-accent" />
            </div>
          </div>

          <div className="bg-surface rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Engagement</p>
                <p className="text-2xl font-bold">{totalEngagement}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-primary" />
            </div>
          </div>

          <div className="bg-surface rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Created</p>
                <p className="text-2xl font-bold">
                  {new Date(campaign.createdAt).toLocaleDateString()}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-accent" />
            </div>
          </div>
        </div>

        {/* Social Account Warning */}
        {Object.keys(user?.socialAccountTokens || {}).length === 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
            <p className="text-yellow-800">
              <strong>Connect your social accounts</strong> to publish ad variations automatically. 
              <button 
                onClick={() => navigate('/social-accounts')}
                className="text-yellow-600 hover:text-yellow-800 font-medium ml-2"
              >
                Connect Now →
              </button>
            </p>
          </div>
        )}

        {/* Ad Variations */}
        <div className="bg-surface rounded-lg shadow-card p-6">
          <h2 className="text-xl font-bold mb-6">Ad Variations</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {campaign.variations.map((variation) => (
              <GeneratedAdCard
                key={variation.variationId}
                variation={variation}
                onPublish={handlePublishVariation}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CampaignDetailsPage