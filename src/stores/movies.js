import { defineStore } from 'pinia'

export const useMovieStore = defineStore('movies', {
  state: () => {
    const savedMovies = localStorage.getItem('movies')
    const defaultMovies = [
      {
        id: 1,
        title: 'Happy Feet',
        year: 2006,
        poster: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/393.png',
        rating: 8.5,
        description: 'Em um mundo de pinguins imperadores, que encontram seus parceiros através da canção, nasce Mano, que não consegue cantar. Em vez disso, ele se destaca pela sua habilidade de sapateado.'
      },
      {
        id: 2,
        title: 'Pinguins de Madagascar',
        year: 2014,
        poster: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/394.png',
        rating: 8.2,
        description: 'Os pinguins Capitão, Kowalski, Rico e Recruta se unem a uma força de elite, a Vento do Norte, para impedir que o vilão Dr. Octavius Brine acabe com os pinguins do mundo todo.'
      },
      {
        id: 3,
        title: "Surf's Up",
        year: 2007,
        poster: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/395.png',
        rating: 7.8,
        description: 'Cody Maverick é um pinguim que sonha em se tornar um grande surfista. Quando finalmente consegue participar de sua primeira competição profissional, percebe que vencer não é tudo.'
      }
    ]
    
    return {
      movies: savedMovies ? JSON.parse(savedMovies) : defaultMovies
    }
  },
  
  getters: {
    getAllMovies: (state) => state.movies,
    getMovieById: (state) => (id) => state.movies.find(movie => movie.id === Number(id))
  },

  actions: {
    saveToLocalStorage() {
      localStorage.setItem('movies', JSON.stringify(this.movies))
    },

    addMovie(movie) {
      this.movies.push(movie)
      this.saveToLocalStorage()
    },

    updateMovie(updatedMovie) {
      const index = this.movies.findIndex(movie => movie.id === updatedMovie.id)
      if (index !== -1) {
        this.movies[index] = updatedMovie
        this.saveToLocalStorage()
      }
    },

    deleteMovie(id) {
      this.movies = this.movies.filter(movie => movie.id !== id)
      this.saveToLocalStorage()
    }
  }
})
