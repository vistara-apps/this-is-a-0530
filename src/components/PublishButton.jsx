import React from 'react'
import { Share2, Clock, CheckCircle } from 'lucide-react'

const PublishButton = ({ variant = 'default', onClick, disabled, children }) => {
  const baseClasses = "px-4 py-2 rounded-md transition-ease flex items-center space-x-2 font-medium"
  
  const variants = {
    default: "bg-primary text-white hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed",
    disabled: "bg-gray-300 text-gray-500 cursor-not-allowed",
    pending: "bg-yellow-500 text-white cursor-wait"
  }

  const getIcon = () => {
    switch (variant) {
      case 'pending':
        return <Clock className="h-4 w-4 animate-pulse" />
      case 'disabled':
        return <Share2 className="h-4 w-4" />
      default:
        return <Share2 className="h-4 w-4" />
    }
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled || variant === 'disabled' || variant === 'pending'}
      className={`${baseClasses} ${variants[variant] || variants.default}`}
    >
      {getIcon()}
      <span>{children}</span>
    </button>
  )
}

export default PublishButton