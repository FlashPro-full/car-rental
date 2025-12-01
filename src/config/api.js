// API Configuration for different environments
const getApiUrl = () => {
  // In production, use environment variable or default to your deployed backend
  if (import.meta.env.PROD) {
    return import.meta.env.VITE_API_URL || 'https://your-backend-domain.com'
  }
  // In development, use localhost
  return import.meta.env.VITE_API_URL || 'http://localhost:8000'
}

export const API_BASE_URL = getApiUrl()

// Helper function to create full API endpoint URLs
export const createApiUrl = (endpoint) => {
  // Remove leading slash if present to avoid double slashes
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint
  return `${API_BASE_URL}/api/${cleanEndpoint}`
}

export default {
  baseURL: API_BASE_URL,
  createUrl: createApiUrl
}

