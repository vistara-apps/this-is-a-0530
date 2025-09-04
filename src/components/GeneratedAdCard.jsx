import React, { useState } from 'react'
import { Share2, Heart, MessageCircle, Eye, Copy, Check } from 'lucide-react'

const GeneratedAdCard = ({ variation, variant = 'default', onPublish }) => {
  const [isPublishing, setIsPublishing] = useState(false)
  const [copied, setCopied] = useState(false)

  const handlePublish = async () => {
    if (onPublish) {
      setIsPublishing(true)
      try {
        await onPublish(variation)
      } finally {
        setIsPublishing(false)
      }
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(variation.copyText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (variant === 'loading') {
    return (
      <div className="bg-surface rounded-lg shadow-card p-6 animate-pulse">
        <div className="bg-gray-200 h-48 rounded-md mb-4"></div>
        <div className="space-y-3">
          <div className="bg-gray-200 h-4 rounded w-3/4"></div>
          <div className="bg-gray-200 h-4 rounded w-1/2"></div>
          <div className="bg-gray-200 h-8 rounded w-full"></div>
        </div>
      </div>
    )
  }

  if (variant === 'error') {
    return (
      <div className="bg-surface rounded-lg shadow-card p-6 border border-red-200">
        <div className="text-center text-red-600">
          <p className="font-medium">Failed to generate variation</p>
          <p className="text-sm mt-1">Please try again</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-surface rounded-lg shadow-card overflow-hidden hover:shadow-lg transition-ease">
      {/* Creative Image */}
      <div className="relative">
        <img 
          src={variation.creativeURL} 
          alt={`Ad variation for ${variation.platform}`}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-2 right-2">
          <span className="bg-primary text-white text-xs px-2 py-1 rounded-sm capitalize">
            {variation.platform}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Copy Text */}
        <div className="mb-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-medium text-sm text-gray-600">Ad Copy</h3>
            <button
              onClick={copyToClipboard}
              className="text-gray-400 hover:text-primary transition-ease"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>
          <p className="text-sm leading-relaxed bg-gray-50 p-3 rounded-md">
            {variation.copyText}
          </p>
        </div>

        {/* Performance Metrics */}
        {variation.postId && (
          <div className="mb-4 flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Eye className="h-3 w-3" />
                <span>{variation.performanceMetrics.views}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Heart className="h-3 w-3" />
                <span>{variation.performanceMetrics.likes}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MessageCircle className="h-3 w-3" />
                <span>{variation.performanceMetrics.comments}</span>
              </div>
            </div>
            <span className="text-green-600 font-medium">Published</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between">
          <div className="text-xs text-gray-500">
            ID: {variation.variationId}
          </div>
          
          {!variation.postId && (
            <button
              onClick={handlePublish}
              disabled={isPublishing}
              className="bg-primary text-white px-4 py-2 rounded-md text-sm hover:bg-primary/90 transition-ease disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isPublishing ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <Share2 className="h-4 w-4" />
              )}
              <span>{isPublishing ? 'Publishing...' : 'Publish'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default GeneratedAdCard