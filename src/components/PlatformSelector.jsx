import React from 'react'

const PlatformSelector = ({ selectedPlatforms, onPlatformChange, variant = 'checkboxGroup' }) => {
  const platforms = [
    { id: 'instagram', name: 'Instagram', icon: '📷' },
    { id: 'tiktok', name: 'TikTok', icon: '🎵' }
  ]

  const handlePlatformToggle = (platformId) => {
    if (selectedPlatforms.includes(platformId)) {
      onPlatformChange(selectedPlatforms.filter(id => id !== platformId))
    } else {
      onPlatformChange([...selectedPlatforms, platformId])
    }
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-text mb-2">
        Target Platforms
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {platforms.map((platform) => (
          <label
            key={platform.id}
            className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-ease ${
              selectedPlatforms.includes(platform.id)
                ? 'border-primary bg-primary/5'
                : 'border-gray-300 hover:border-primary/50'
            }`}
          >
            <input
              type="checkbox"
              checked={selectedPlatforms.includes(platform.id)}
              onChange={() => handlePlatformToggle(platform.id)}
              className="hidden"
            />
            <span className="text-2xl">{platform.icon}</span>
            <div className="flex-1">
              <div className="font-medium">{platform.name}</div>
              <div className="text-xs text-gray-500">
                {platform.id === 'instagram' && 'Square & story formats'}
                {platform.id === 'tiktok' && 'Vertical video optimized'}
              </div>
            </div>
            <div className={`w-4 h-4 border-2 rounded transition-ease ${
              selectedPlatforms.includes(platform.id)
                ? 'border-primary bg-primary'
                : 'border-gray-300'
            }`}>
              {selectedPlatforms.includes(platform.id) && (
                <div className="w-2 h-2 bg-white rounded-sm m-0.5"></div>
              )}
            </div>
          </label>
        ))}
      </div>
    </div>
  )
}

export default PlatformSelector