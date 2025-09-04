import React, { useState, useRef } from 'react'
import { Upload, X, Image } from 'lucide-react'

const ImageUploader = ({ onImageUpload, variant = 'default' }) => {
  const [dragActive, setDragActive] = useState(false)
  const [uploadedImage, setUploadedImage] = useState(null)
  const fileInputRef = useRef(null)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const files = e.dataTransfer.files
    if (files && files[0]) {
      handleFile(files[0])
    }
  }

  const handleFileInput = (e) => {
    const files = e.target.files
    if (files && files[0]) {
      handleFile(files[0])
    }
  }

  const handleFile = (file) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const imageUrl = e.target.result
        setUploadedImage(imageUrl)
        onImageUpload(imageUrl, file)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = () => {
    setUploadedImage(null)
    onImageUpload(null, null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  if (variant === 'dragDrop') {
    return (
      <div className="w-full">
        <div
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-ease ${
            dragActive 
              ? 'border-primary bg-primary/5' 
              : 'border-gray-300 hover:border-primary/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          {uploadedImage ? (
            <div className="relative">
              <img 
                src={uploadedImage} 
                alt="Uploaded" 
                className="max-h-64 mx-auto rounded-md shadow-card"
              />
              <button
                onClick={removeImage}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-ease"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <>
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-lg font-medium mb-2">Drop your image here</p>
              <p className="text-sm text-gray-500 mb-4">or click to browse</p>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-ease"
              >
                Choose File
              </button>
            </>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center space-x-4">
      <div className="flex-1">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInput}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      {uploadedImage && (
        <div className="relative">
          <img 
            src={uploadedImage} 
            alt="Uploaded" 
            className="h-16 w-16 object-cover rounded-md shadow-card"
          />
          <button
            onClick={removeImage}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-ease"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}
    </div>
  )
}

export default ImageUploader