import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useAPI } from '../contexts/APIContext'
import ImageUploader from '../components/ImageUploader'
import PlatformSelector from '../components/PlatformSelector'
import GeneratedAdCard from '../components/GeneratedAdCard'
import { Sparkles, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'

const CampaignCreatePage = () => {
  const { user } = useAuth()
  const { generateAdVariations } = useAPI()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    inputImage: null,
    inputPrompt: '',
    platforms: ['instagram']
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedVariations, setGeneratedVariations] = useState([])
  const [step, setStep] = useState('input') // 'input' | 'generating' | 'review'

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please sign in to create campaigns</h1>
        </div>
      </div>
    )
  }

  const handleImageUpload = (imageUrl, file) => {
    setFormData(prev => ({ ...prev, inputImage: imageUrl }))
  }

  const handlePlatformChange = (platforms) => {
    setFormData(prev => ({ ...prev, platforms }))
  }

  const handleGenerate = async () => {
    if (!formData.inputPrompt.trim()) {
      toast.error('Please provide a prompt or description')
      return
    }

    if (formData.platforms.length === 0) {
      toast.error('Please select at least one platform')
      return
    }

    setIsGenerating(true)
    setStep('generating')

    try {
      const variations = await generateAdVariations(
        formData.inputImage,
        formData.inputPrompt,
        formData.platforms
      )
      
      setGeneratedVariations(variations)
      setStep('review')
      toast.success('Ad variations generated successfully!')
    } catch (error) {
      toast.error('Failed to generate ad variations')
      setStep('input')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSaveCampaign = () => {
    const campaign = {
      campaignId: `campaign_${Date.now()}`,
      userId: user.userId,
      inputPrompt: formData.inputPrompt,
      inputImageURL: formData.inputImage,
      platforms: formData.platforms,
      variations: generatedVariations,
      createdAt: new Date().toISOString(),
      status: 'active'
    }

    // Save to localStorage (in real app, this would be saved to database)
    const existingCampaigns = JSON.parse(localStorage.getItem('adremix_campaigns') || '[]')
    existingCampaigns.push(campaign)
    localStorage.setItem('adremix_campaigns', JSON.stringify(existingCampaigns))

    toast.success('Campaign saved successfully!')
    navigate(`/campaigns/${campaign.campaignId}`)
  }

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
          
          <h1 className="text-3xl font-bold mb-2">Create New Campaign</h1>
          <p className="text-text/60">
            Generate AI-powered ad variations for your product or service.
          </p>
        </div>

        {step === 'input' && (
          <div className="space-y-8">
            {/* Input Form */}
            <div className="bg-surface rounded-lg shadow-card p-6">
              <h2 className="text-xl font-bold mb-6">Campaign Details</h2>
              
              <div className="space-y-6">
                {/* Product Image Upload */}
                <div>
                  <label className="block text-sm font-medium mb-3">
                    Product Image (Optional)
                  </label>
                  <ImageUploader 
                    onImageUpload={handleImageUpload}
                    variant="dragDrop"
                  />
                </div>

                {/* Prompt Input */}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Product/Service Description *
                  </label>
                  <textarea
                    value={formData.inputPrompt}
                    onChange={(e) => setFormData(prev => ({ ...prev, inputPrompt: e.target.value }))}
                    placeholder="Describe your product or service. Be specific about features, benefits, and target audience..."
                    className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary min-h-[120px] resize-y"
                    rows={5}
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    The more detailed your description, the better the AI can create targeted ad variations.
                  </p>
                </div>

                {/* Platform Selection */}
                <PlatformSelector
                  selectedPlatforms={formData.platforms}
                  onPlatformChange={handlePlatformChange}
                />
              </div>
            </div>

            {/* Generate Button */}
            <div className="text-center">
              <button
                onClick={handleGenerate}
                disabled={!formData.inputPrompt.trim() || formData.platforms.length === 0}
                className="bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition-ease disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-3 mx-auto"
              >
                <Sparkles className="h-6 w-6" />
                <span>Generate Ad Variations</span>
              </button>
            </div>
          </div>
        )}

        {step === 'generating' && (
          <div className="bg-surface rounded-lg shadow-card p-12">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
              <h2 className="text-2xl font-bold mb-4">Generating Your Ad Variations</h2>
              <p className="text-text/60 max-w-md mx-auto">
                Our AI is creating multiple ad variations optimized for your selected platforms. 
                This usually takes 30-60 seconds.
              </p>
            </div>
          </div>
        )}

        {step === 'review' && (
          <div className="space-y-8">
            {/* Generated Variations */}
            <div className="bg-surface rounded-lg shadow-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Generated Ad Variations</h2>
                <button
                  onClick={() => setStep('input')}
                  className="text-text/60 hover:text-text transition-ease"
                >
                  Edit Campaign
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {generatedVariations.map((variation) => (
                  <GeneratedAdCard
                    key={variation.variationId}
                    variation={variation}
                  />
                ))}
              </div>
            </div>

            {/* Save Campaign */}
            <div className="text-center">
              <button
                onClick={handleSaveCampaign}
                className="bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition-ease"
              >
                Save Campaign & Continue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CampaignCreatePage