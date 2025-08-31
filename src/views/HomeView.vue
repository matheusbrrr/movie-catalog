<template>
  <div class="home">
    <header class="fade-in">
      <h1>Catálogo de Filmes de Pinguim</h1>
      <button @click="handleLogout" class="logout-btn">Sair</button>
    </header>
    
    <div class="movies-grid">
      <div v-for="movie in movies" 
           :key="movie.id" 
           class="movie-card fade-in"
           @click="router.push(`/movie/${movie.id}`)">
        <div class="movie-poster">
          <img :src="movie.poster" :alt="movie.title">
        </div>
        <div class="movie-info">
          <h3>{{ movie.title }}</h3>
          <p class="year">{{ movie.year }}</p>
          <p class="rating">⭐ {{ movie.rating }}/10</p>
          <button class="view-details">Ver Detalhes</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useMovieStore } from '../stores/movies'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { toast } from 'vue3-toastify'

const movieStore = useMovieStore()
const { movies } = storeToRefs(movieStore)
const authStore = useAuthStore()
const router = useRouter()

const handleLogout = () => {
  authStore.logout()
  toast.info('Logged out successfully!')
  router.push('/login')
}
</script>

<style scoped>
.home {
  padding: 2rem;
  min-height: 100vh;
  background-color: var(--background-color);
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
  padding: 0 1rem;
}

h1 {
  color: var(--text-color);
  font-size: 2.5rem;
  margin: 0;
}

.logout-btn {
  padding: 0.75rem 1.5rem;
  background-color: var(--error-color);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1rem;
  font-weight: 500;
}

.logout-btn:hover {
  background-color: var(--error-color-dark);
  transform: translateY(-2px);
}

.movies-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2.5rem;
  padding: 0 1rem;
}

.movie-card {
  background: var(--card-background);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
  cursor: pointer;
}

.movie-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 12px rgba(0, 0, 0, 0.3);
}

.movie-poster {
  position: relative;
  height: 380px;
  background: #1f1f1f;
  overflow: hidden;
}

.movie-poster img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.movie-card:hover .movie-poster img {
  transform: scale(1.05);
}

.movie-info {
  padding: 1.5rem;
}

.movie-info h3 {
  margin: 0;
  font-size: 1.4rem;
  color: var(--text-color);
  margin-bottom: 0.5rem;
}

.year {
  color: var(--text-secondary);
  margin: 0.5rem 0;
  font-size: 1.1rem;
}

.rating {
  color: #f39c12;
  font-weight: bold;
  margin: 0.5rem 0;
  font-size: 1.1rem;
}

.view-details {
  width: 100%;
  padding: 0.75rem;
  margin-top: 1rem;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  transition: background-color 0.3s;
}

.view-details:hover {
  background-color: var(--primary-color-dark);
}
</style>
&lt;/style>
