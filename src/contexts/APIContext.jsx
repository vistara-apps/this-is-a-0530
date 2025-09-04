import React, { createContext, useContext } from 'react'
import OpenAI from 'openai'
import toast from 'react-hot-toast'

const APIContext = createContext()

export const useAPI = () => {
  const context = useContext(APIContext)
  if (!context) {
    throw new Error('useAPI must be used within an APIProvider')
  }
  return context
}

export const APIProvider = ({ children }) => {
  // Initialize OpenAI client
  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  })

  const generateAdVariations = async (inputImage, prompt, platforms) => {
    try {
      // Generate image variations using OpenAI
      const imageVariations = []
      
      for (let i = 0; i < 3; i++) {
        try {
          const response = await openai.chat.completions.create({
            model: "google/gemini-2.0-flash-001",
            messages: [
              {
                role: "user",
                content: `Create an engaging ad creative description for: ${prompt}. This should be optimized for ${platforms.join(' and ')} platforms. Focus on visual elements, color schemes, and composition that would work well for social media advertising.`
              }
            ],
            max_tokens: 200
          })

          imageVariations.push({
            id: `variation_${i + 1}`,
            description: response.choices[0].message.content,
            imageUrl: `https://picsum.photos/400/600?random=${Date.now() + i}`, // Placeholder image
            platform: platforms[i % platforms.length]
          })
        } catch (error) {
          console.error('Error generating variation:', error)
          // Fallback variation
          imageVariations.push({
            id: `variation_${i + 1}`,
            description: `Ad variation ${i + 1} for ${prompt}`,
            imageUrl: `https://picsum.photos/400/600?random=${Date.now() + i}`,
            platform: platforms[i % platforms.length]
          })
        }
      }

      // Generate copy variations
      const copyVariations = await generateCopyVariations(prompt, platforms)

      // Combine image and copy variations
      const adVariations = imageVariations.map((img, index) => ({
        variationId: img.id,
        platform: img.platform,
        creativeURL: img.imageUrl,
        copyText: copyVariations[index] || `Engaging copy for ${prompt}`,
        description: img.description,
        performanceMetrics: {
          views: 0,
          likes: 0,
          comments: 0
        },
        postId: null,
        postStatus: 'ready'
      }))

      return adVariations
    } catch (error) {
      console.error('Error generating ad variations:', error)
      toast.error('Failed to generate ad variations')
      throw error
    }
  }

  const generateCopyVariations = async (prompt, platforms) => {
    try {
      const copyPromises = platforms.map(async (platform) => {
        const response = await openai.chat.completions.create({
          model: "google/gemini-2.0-flash-001",
          messages: [
            {
              role: "user",
              content: `Write an engaging ${platform} ad copy for: ${prompt}. 
              ${platform === 'instagram' ? 'Use hashtags and be visually focused.' : ''}
              ${platform === 'tiktok' ? 'Make it trendy and catchy for younger audience.' : ''}
              Keep it under 150 characters and make it compelling.`
            }
          ],
          max_tokens: 100
        })
        return response.choices[0].message.content.trim()
      })

      return await Promise.all(copyPromises)
    } catch (error) {
      console.error('Error generating copy variations:', error)
      return platforms.map(() => `Discover amazing ${prompt}! 🚀`)
    }
  }

  const postToSocialMedia = async (variation, platform) => {
    try {
      // Simulate social media posting
      const mockPostId = `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Simulate success/failure (90% success rate)
      if (Math.random() > 0.1) {
        return {
          success: true,
          postId: mockPostId,
          platform,
          url: `https://${platform}.com/post/${mockPostId}`
        }
      } else {
        throw new Error('Failed to post to social media')
      }
    } catch (error) {
      console.error('Error posting to social media:', error)
      throw error
    }
  }

  const getPerformanceMetrics = async (postId, platform) => {
    try {
      // Simulate fetching performance metrics
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      return {
        views: Math.floor(Math.random() * 10000) + 100,
        likes: Math.floor(Math.random() * 500) + 10,
        comments: Math.floor(Math.random() * 50) + 1,
        shares: Math.floor(Math.random() * 100) + 1,
        lastUpdated: new Date().toISOString()
      }
    } catch (error) {
      console.error('Error fetching performance metrics:', error)
      return {
        views: 0,
        likes: 0,
        comments: 0,
        shares: 0,
        lastUpdated: new Date().toISOString()
      }
    }
  }

  const value = {
    generateAdVariations,
    postToSocialMedia,
    getPerformanceMetrics
  }

  return (
    <APIContext.Provider value={value}>
      {children}
    </APIContext.Provider>
  )
}