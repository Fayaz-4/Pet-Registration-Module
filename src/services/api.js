import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
})

export const petsAPI = {
  create: async (payload) => {
    // Fallback mock mode when no backend is running.
    if (import.meta.env.VITE_USE_MOCK === 'true') {
      await new Promise((resolve) => setTimeout(resolve, 700))
      return { data: { id: Date.now(), ...payload } }
    }

    return api.post('/pets', payload)
  }
}
