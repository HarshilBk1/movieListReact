import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const API_URL = 'https://api.sampleapis.com/movies/scifi'

export const fetchMovies = createAsyncThunk(
  'movies/fetchMovies',
  async (query = '', thunkAPI) => {
    const response = await fetch(API_URL)
    if (!response.ok) {
      throw new Error('Failed to load movies')
    }

    const data = await response.json()
    const normalized = data.map((item, index) => ({
      id: item.id ?? `${item.title}-${index}`,
      title: item.title || 'Untitled',
      year: item.year || item.releaseDate || 'N/A',
      genres: item.genres ? item.genres.join(', ') : item.genre || 'Unknown',
      director: item.director || 'Unknown',
      summary: item.plot || item.synopsis || item.description || 'No description available.',
      poster:
        item.posterURL || item.poster || item.image ||
        'https://via.placeholder.com/300x450?text=No+Image',
    }))

    const filtered = query
      ? normalized.filter(movie =>
          movie.title.toLowerCase().includes(query.toLowerCase())
        )
      : normalized

    return filtered
  }
)

const movieSlice = createSlice({
  name: 'movies',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    searchTerm: '',
  },
  reducers: {
    setSearchTerm(state, action) {
      state.searchTerm = action.payload
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchMovies.pending, state => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export const { setSearchTerm } = movieSlice.actions
export default movieSlice.reducer
