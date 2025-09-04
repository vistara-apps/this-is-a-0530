import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Zap, Sparkles, Target, BarChart3, ArrowRight } from 'lucide-react'

const HomePage = () => {
  const { user } = useAuth()

  const features = [
    {
      icon: <Sparkles className="h-8 w-8 text-primary" />,
      title: "AI-Powered Ad Generation",
      description: "Upload a product image or prompt, and get 3-5 distinct ad variations with optimized visuals and copy."
    },
    {
      icon: <Target className="h-8 w-8 text-accent" />,
      title: "Platform-Specific Styling",
      description: "Automatically adapt creatives for TikTok and Instagram with proper aspect ratios and platform best practices."
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "Automated Posting",
      description: "Deploy ad variations directly to your test social media accounts with one click."
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-accent" />,
      title: "Performance Insights",
      description: "Track views, likes, and comments for your posted ads to identify winning creatives."
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-text mb-6">
            Spin AI-powered ad variations and deploy instantly
          </h1>
          <p className="text-xl text-text/80 mb-8 max-w-3xl mx-auto leading-7">
            Transform your marketing workflow with AI that generates multiple ad creatives 
            and automatically tests them on social media platforms.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {user ? (
              <Link 
                to="/dashboard" 
                className="bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition-ease flex items-center space-x-2"
              >
                <span>Go to Dashboard</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
            ) : (
              <>
                <Link 
                  to="/signup" 
                  className="bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition-ease flex items-center space-x-2"
                >
                  <span>Start Creating Ads</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link 
                  to="/login" 
                  className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary hover:text-white transition-ease"
                >
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything you need to scale your ad creative
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-bg rounded-lg p-8 shadow-card hover:shadow-lg transition-ease">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                <p className="text-text/80 leading-7">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to revolutionize your ad creative process?
          </h2>
          <p className="text-xl text-text/80 mb-8">
            Join marketers and creators who are already using AI to generate and test 
            ad variations at scale.
          </p>
          
          {!user && (
            <Link 
              to="/signup" 
              className="bg-primary text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-primary/90 transition-ease inline-flex items-center space-x-2"
            >
              <span>Get Started Free</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          )}
        </div>
      </section>
    </div>
  )
}

export default HomePage