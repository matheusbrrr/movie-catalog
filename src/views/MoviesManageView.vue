<template>
  <div class="movies-manage">
    <div class="movies-header fade-in">
      <h1>Gerenciar Filmes</h1>
      <button @click="openModal()" class="add-btn">Adicionar Filme</button>
    </div>

    <div class="movies-table-container fade-in">
      <table class="movies-table">
        <thead>
          <tr>
            <th style="width: 80px">Poster</th>
            <th>Título</th>
            <th style="width: 100px">Ano</th>
            <th style="width: 120px">Avaliação</th>
            <th style="width: 120px">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="movie in movies" :key="movie.id" class="movie-row">
            <td>
              <img :src="movie.poster" :alt="movie.title" class="movie-thumb">
            </td>
            <td>
              <div class="movie-title">{{ movie.title }}</div>
            </td>
            <td>
              <div class="movie-year">{{ movie.year }}</div>
            </td>
            <td>
              <div class="movie-rating">⭐ {{ movie.rating }}/10</div>
            </td>
            <td>
              <div class="actions">
                <button @click="openModal(movie)" class="edit-btn" title="Editar">
                  ✏️
                </button>
                <button @click="deleteMovie(movie.id)" class="delete-btn" title="Excluir">
                  🗑️
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal para adicionar/editar filme -->
    <div v-if="showModal" class="modal-overlay" @click="closeModal">
      <div class="modal-content" @click.stop>
        <h2>{{ editingMovie ? 'Editar' : 'Adicionar' }} Filme</h2>
        <form @submit.prevent="saveMovie">
          <div class="form-group">
            <label>Título</label>
            <input v-model="movieForm.title" required>
          </div>

          <div class="form-group">
            <label>Ano</label>
            <input v-model="movieForm.year" type="number" min="1900" :max="new Date().getFullYear()" required>
          </div>

          <div class="form-group">
            <label>URL do Poster</label>
            <input v-model="movieForm.poster" type="url" required>
          </div>

          <div class="form-group">
            <label>Avaliação</label>
            <input v-model="movieForm.rating" type="number" step="0.1" min="0" max="10" required>
          </div>

          <div class="form-group">
            <label>Descrição</label>
            <textarea v-model="movieForm.description" rows="4" required></textarea>
          </div>

          <div class="modal-actions">
            <button type="button" @click="closeModal" class="cancel-btn">Cancelar</button>
            <button type="submit" class="save-btn">Salvar</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useMovieStore } from '../stores/movies'
import { toast } from 'vue3-toastify'
import { storeToRefs } from 'pinia'

const movieStore = useMovieStore()
const { movies } = storeToRefs(movieStore)

const showModal = ref(false)
const editingMovie = ref(null)

const movieForm = reactive({
  title: '',
  year: new Date().getFullYear(),
  poster: '',
  rating: 0,
  description: ''
})

const openModal = (movie = null) => {
  if (movie) {
    editingMovie.value = movie
    Object.assign(movieForm, movie)
  } else {
    editingMovie.value = null
    Object.assign(movieForm, {
      title: '',
      year: new Date().getFullYear(),
      poster: '',
      rating: 0,
      description: ''
    })
  }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editingMovie.value = null
}

const saveMovie = () => {
  if (editingMovie.value) {
    movieStore.updateMovie({
      ...movieForm,
      id: editingMovie.value.id
    })
    toast.success('Filme atualizado com sucesso!')
  } else {
    movieStore.addMovie({
      ...movieForm,
      id: Date.now()
    })
    toast.success('Filme adicionado com sucesso!')
  }
  closeModal()
}

const deleteMovie = (id) => {
  if (confirm('Tem certeza que deseja excluir este filme?')) {
    movieStore.deleteMovie(id)
    toast.success('Filme excluído com sucesso!')
  }
}
</script>

<style scoped>
.movies-manage {
  padding: 2rem;
  min-height: 100vh;
}

.movies-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.add-btn {
  padding: 0.75rem 1.5rem;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.add-btn:hover {
  background-color: var(--primary-color-dark);
  transform: translateY(-2px);
}

.movies-table-container {
  background-color: var(--card-background);
  border-radius: 12px;
  padding: 1rem;
  overflow-x: auto;
}

.movies-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  color: var(--text-color);
}

.movies-table th,
.movies-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  vertical-align: middle;
}

.movies-table th {
  font-weight: 600;
  color: var(--text-secondary);
  position: sticky;
  top: 0;
  background-color: var(--card-background);
  z-index: 1;
  white-space: nowrap;
}

.movies-table th:last-child {
  text-align: center;
}

.movies-table td {
  transition: background-color 0.3s ease;
}

.movies-table tr:hover td {
  background-color: rgba(255, 255, 255, 0.05);
}

.movie-thumb {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.actions {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  align-items: center;
}

.edit-btn,
.delete-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1.2rem;
}

.edit-btn {
  background-color: rgba(var(--primary-color-rgb), 0.1);
  color: var(--primary-color);
}

.delete-btn {
  background-color: rgba(var(--error-color-rgb), 0.1);
  color: var(--error-color);
}

.edit-btn:hover {
  background-color: var(--primary-color);
  color: white;
  transform: translateY(-2px);
}

.delete-btn:hover {
  background-color: var(--error-color);
  color: white;
  transform: translateY(-2px);
}

.movie-title {
  font-weight: 500;
  color: var(--text-color);
}

.movie-year {
  font-weight: 500;
  color: var(--text-secondary);
  text-align: center;
}

.movie-rating {
  font-weight: 500;
  color: #f39c12;
  text-align: center;
}

/* Modal styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: var(--card-background);
  padding: 2rem;
  border-radius: 12px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-content h2 {
  margin-bottom: 1.5rem;
  color: var(--text-color);
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: var(--text-secondary);
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 6px;
  background-color: rgba(255, 255, 255, 0.05);
  color: var(--text-color);
}

.form-group textarea {
  resize: vertical;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1.5rem;
}

.cancel-btn,
.save-btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.cancel-btn {
  background-color: transparent;
  color: var(--text-color);
  border: 1px solid var(--text-secondary);
}

.save-btn {
  background-color: var(--primary-color);
  color: white;
}

.cancel-btn:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.save-btn:hover {
  background-color: var(--primary-color-dark);
}

@media (max-width: 768px) {
  .movies-manage {
    margin-left: 80px;
    padding: 1rem;
  }
  
  .sidebar.collapsed + .movies-manage {
    margin-left: 0;
  }

  .movies-header {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }

  .add-btn {
    width: 100%;
  }

  .actions {
    flex-direction: column;
  }
}
</style>
