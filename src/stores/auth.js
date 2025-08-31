import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    isAuthenticated: false,
    user: null
  }),
  
  actions: {
    login(username, password) {
      // Mock login - in a real app this would be an API call
      if (username === 'admin' && password === 'admin') {
        this.isAuthenticated = true
        this.user = { username }
        localStorage.setItem('isAuthenticated', 'true')
        return true
      }
      return false
    },
    
    logout() {
      this.isAuthenticated = false
      this.user = null
      localStorage.removeItem('isAuthenticated')
    }
  }
})
