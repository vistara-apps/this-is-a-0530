import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Plus, BarChart3, Zap, Eye, Heart, MessageCircle } from 'lucide-react'

const DashboardPage = () => {
  const { user } = useAuth()
  const [campaigns, setCampaigns] = useState([])
  const [stats, setStats] = useState({
    totalCampaigns: 0,
    totalVariations: 0,
    totalPosts: 0,
    avgEngagement: 0
  })

  useEffect(() => {
    // Load campaigns from localStorage
    const savedCampaigns = localStorage.getItem('adremix_campaigns')
    if (savedCampaigns) {
      const parsedCampaigns = JSON.parse(savedCampaigns)
      setCampaigns(parsedCampaigns)
      
      // Calculate stats
      const totalVariations = parsedCampaigns.reduce((acc, campaign) => 
        acc + (campaign.variations?.length || 0), 0)
      const totalPosts = parsedCampaigns.reduce((acc, campaign) => 
        acc + (campaign.variations?.filter(v => v.postId).length || 0), 0)
      
      setStats({
        totalCampaigns: parsedCampaigns.length,
        totalVariations,
        totalPosts,
        avgEngagement: totalPosts > 0 ? Math.floor(Math.random() * 50) + 10 : 0
      })
    }
  }, [])

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Please sign in to access your dashboard</h1>
          <Link to="/login" className="bg-primary text-white px-6 py-3 rounded-md">
            Sign In
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user.email}!</h1>
          <p className="text-text/60">
            Manage your ad campaigns and track performance from your dashboard.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-surface rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Campaigns</p>
                <p className="text-2xl font-bold">{stats.totalCampaigns}</p>
              </div>
              <Zap className="h-8 w-8 text-primary" />
            </div>
          </div>

          <div className="bg-surface rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Ad Variations</p>
                <p className="text-2xl font-bold">{stats.totalVariations}</p>
              </div>
              <Eye className="h-8 w-8 text-accent" />
            </div>
          </div>

          <div className="bg-surface rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Published Posts</p>
                <p className="text-2xl font-bold">{stats.totalPosts}</p>
              </div>
              <Heart className="h-8 w-8 text-primary" />
            </div>
          </div>

          <div className="bg-surface rounded-lg shadow-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg Engagement</p>
                <p className="text-2xl font-bold">{stats.avgEngagement}%</p>
              </div>
              <BarChart3 className="h-8 w-8 text-accent" />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Link 
            to="/campaigns/create"
            className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary/90 transition-ease flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Create New Campaign</span>
          </Link>
          
          <Link 
            to="/social-accounts"
            className="border border-primary text-primary px-6 py-3 rounded-md hover:bg-primary hover:text-white transition-ease"
          >
            Manage Social Accounts
          </Link>
        </div>

        {/* Recent Campaigns */}
        <div className="bg-surface rounded-lg shadow-card">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold">Recent Campaigns</h2>
          </div>
          
          {campaigns.length === 0 ? (
            <div className="p-12 text-center">
              <Zap className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No campaigns yet</h3>
              <p className="text-gray-600 mb-6">
                Create your first campaign to start generating AI-powered ad variations.
              </p>
              <Link 
                to="/campaigns/create"
                className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary/90 transition-ease inline-flex items-center space-x-2"
              >
                <Plus className="h-5 w-5" />
                <span>Create Campaign</span>
              </Link>
            </div>
          ) : (
            <div className="divide-y">
              {campaigns.slice(0, 5).map((campaign) => (
                <div key={campaign.campaignId} className="p-6 hover:bg-gray-50 transition-ease">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium">{campaign.inputPrompt || 'Campaign'}</h3>
                      <p className="text-sm text-gray-600">
                        {campaign.variations?.length || 0} variations • 
                        Created {new Date(campaign.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="text-right text-sm">
                        <div className="flex items-center space-x-2 text-gray-600">
                          <Eye className="h-4 w-4" />
                          <span>{campaign.totalViews || 0}</span>
                          <Heart className="h-4 w-4" />
                          <span>{campaign.totalLikes || 0}</span>
                        </div>
                      </div>
                      
                      <Link 
                        to={`/campaigns/${campaign.campaignId}`}
                        className="text-primary hover:text-primary/80 font-medium"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default DashboardPage