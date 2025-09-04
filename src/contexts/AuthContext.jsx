import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate auth check
    const checkAuth = () => {
      const savedUser = localStorage.getItem('adremix_user')
      if (savedUser) {
        setUser(JSON.parse(savedUser))
      }
      setLoading(false)
    }
    
    checkAuth()
  }, [])

  const login = async (email, password) => {
    // Simulate login
    const mockUser = {
      userId: 'user_123',
      email,
      subscriptionTier: 'free',
      socialAccountTokens: {}
    }
    setUser(mockUser)
    localStorage.setItem('adremix_user', JSON.stringify(mockUser))
    return mockUser
  }

  const signup = async (email, password) => {
    // Simulate signup
    const mockUser = {
      userId: 'user_' + Date.now(),
      email,
      subscriptionTier: 'free',
      socialAccountTokens: {}
    }
    setUser(mockUser)
    localStorage.setItem('adremix_user', JSON.stringify(mockUser))
    return mockUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('adremix_user')
  }

  const connectSocialAccount = (platform, token) => {
    const updatedUser = {
      ...user,
      socialAccountTokens: {
        ...user.socialAccountTokens,
        [platform]: token
      }
    }
    setUser(updatedUser)
    localStorage.setItem('adremix_user', JSON.stringify(updatedUser))
  }

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    connectSocialAccount
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}