<template>
  <div class="movie-detail">
    <div class="back-button fade-in">
      <button @click="router.push('/')" class="btn-back">← Voltar</button>
    </div>
    <div class="movie-content" v-if="movie">
      <div class="movie-poster">
        <img :src="movie.poster" :alt="movie.title">
      </div>
      <div class="movie-info">
        <h1>{{ movie.title }}</h1>
        <div class="movie-meta">
          <span class="year">{{ movie.year }}</span>
          <span class="rating">⭐ {{ movie.rating }}/10</span>
        </div>
        <div class="movie-synopsis">
          <h2>Sinopse</h2>
          <p>{{ movie.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useMovieStore } from '../stores/movies'
import { useRoute, useRouter } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()
const router = useRouter()
const movieStore = useMovieStore()

const movie = computed(() => {
  return movieStore.getMovieById(Number(route.params.id))
})
</script>

<style scoped>
.movie-detail {
  min-height: 100vh;
  padding: 2rem;
  background-color: var(--background-color);
  color: var(--text-color);
  margin-left: 250px;
  transition: margin-left 0.3s ease;
}

.sidebar.collapsed ~ .movie-detail {
  margin-left: 80px;
}

.back-button {
  margin-bottom: 2rem;
}

.btn-back {
  padding: 0.5rem 1rem;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s;
}

.btn-back:hover {
  background-color: var(--primary-color-dark);
}

.movie-content {
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: 3rem;
  max-width: 1200px;
  margin: 0 auto;
  background-color: var(--card-background);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);
}

.movie-poster img {
  width: 100%;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

.movie-info h1 {
  margin: 0 0 1rem 0;
  font-size: 2.5rem;
  color: var(--text-color);
}

.movie-meta {
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
  font-size: 1.2rem;
}

.year {
  color: var(--text-secondary);
}

.rating {
  color: #f39c12;
  font-weight: bold;
}

.movie-synopsis h2 {
  color: var(--text-color);
  margin-bottom: 1rem;
}

.movie-synopsis p {
  color: var(--text-secondary);
  line-height: 1.6;
  font-size: 1.1rem;
}

@media (max-width: 768px) {
  .movie-content {
    grid-template-columns: 1fr;
  }
  
  .movie-poster {
    max-width: 300px;
    margin: 0 auto;
  }
}
</style>
