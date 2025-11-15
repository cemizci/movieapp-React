import axios from 'axios';
import { API_KEY, BASE_URL, ENDPOINTS } from '../utils/constants';

const tmdbApi = axios.create({
    baseURL: BASE_URL,
    params: {
        api_key : API_KEY,
        language: 'tr-TR'
    },
});

export const movieApi = {
    // Trending filmler
    getTrending : (page = 1) => {
        return tmdbApi.get(ENDPOINTS.trending, {
            params: {page}
        })
    },

    // Now Playing
    getNowPlaying: (page = 1 ) => {
        return tmdbApi.get(ENDPOINTS.nowPlaying, {
            params: {page}
        })
    },

    // Popular
    getPopular: (page = 1) => {
        return tmdbApi.get(ENDPOINTS.popular, {
            params: {page}
        })
    },

    // Top Rated
    getTopRated: (page = 1) => {
        return tmdbApi.get(ENDPOINTS.topRated, {
            params: {page}
        })
    },

    //Upcoming
    getUpcoming : (page = 1) => {
        return tmdbApi.get(ENDPOINTS.upcoming, {
            params: {page}
        })
    },

    // Film detayları
    getMovieDetail: (movieId) => {
        return tmdbApi.get(`${ENDPOINTS.movieDetail}/${movieId}`)
    },

    // Film cast & crew
    getMovieCredits: (movieId) => {
        return tmdbApi.get(`${ENDPOINTS.movieDetail}/${movieId}/credits`)
    },

    // Film videoları (trailers)
    getMovieVideos: (movieId) => {
        return tmdbApi.get(`${ENDPOINTS.movieDetail}/${movieId}/videos`)
    },

    // Film yorumları
    getMovieReviews: (movieId, page = 1) => {
        return  tmdbApi.get(`${ENDPOINTS.movieDetail}/${movieId}/reviews` , {
            params: {page}
        })
    },

    // Benzer filmler
    getSimilarMovies: (movieId, page = 1) => {
        return tmdbApi.get(`${ENDPOINTS.movieDetail}/${movieId}/similar`, {
            params: {page}
        })
    },

    // Film ara
    searchMovies: (query, page = 1) => {
        return tmdbApi.get(ENDPOINTS.search , {
            params: {query, page}
        })
    },

    getGenres: () => {
        return tmdbApi.get(ENDPOINTS.genres)
    },

    getMoviesByGenre: (genreId, page = 1) => {
        return tmdbApi.get('/discover/movie', {
            params: {
                with_genres: genreId,page
            }
        })
    }
}

export default tmdbApi;