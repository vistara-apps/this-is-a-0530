import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { APIProvider } from './contexts/APIContext'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import CampaignCreatePage from './pages/CampaignCreatePage'
import CampaignDetailsPage from './pages/CampaignDetailsPage'
import SocialAccountsPage from './pages/SocialAccountsPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'

function App() {
  return (
    <AuthProvider>
      <APIProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="signup" element={<SignupPage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="campaigns/create" element={<CampaignCreatePage />} />
            <Route path="campaigns/:id" element={<CampaignDetailsPage />} />
            <Route path="social-accounts" element={<SocialAccountsPage />} />
          </Route>
        </Routes>
      </APIProvider>
    </AuthProvider>
  )
}

export default App