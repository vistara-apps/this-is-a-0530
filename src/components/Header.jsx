import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Zap, User, LogOut } from 'lucide-react'

const Header = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="bg-surface shadow-card border-b">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Zap className="h-8 w-8 text-primary" />
            <span className="text-3xl font-bold text-text">AdRemix</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            {user ? (
              <>
                <Link to="/dashboard" className="text-text hover:text-primary transition-ease">
                  Dashboard
                </Link>
                <Link to="/campaigns/create" className="text-text hover:text-primary transition-ease">
                  Create Campaign
                </Link>
                <Link to="/social-accounts" className="text-text hover:text-primary transition-ease">
                  Social Accounts
                </Link>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <span className="text-sm">{user.email}</span>
                    <span className="text-xs bg-accent text-white px-2 py-1 rounded-sm">
                      {user.subscriptionTier}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-text hover:text-red-500 transition-ease"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-text hover:text-primary transition-ease">
                  Login
                </Link>
                <Link 
                  to="/signup" 
                  className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-ease"
                >
                  Sign Up
                </Link>
              </>
            )}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            {user ? (
              <button
                onClick={handleLogout}
                className="text-text hover:text-red-500 transition-ease"
              >
                <LogOut className="h-6 w-6" />
              </button>
            ) : (
              <Link 
                to="/login" 
                className="bg-primary text-white px-3 py-2 rounded-md text-sm"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header