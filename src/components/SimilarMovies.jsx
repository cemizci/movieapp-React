import React, { useState, useEffect } from 'react';
import { movieApi } from '../services/tmdbApi';
import MovieCard from './MovieCard';
import { MovieCardSkeleton } from './Loading';

const SimilarMovies = ({ movieId }) => {

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSimilarMovies = async() => {
      try {
        setLoading(true)
        const response = await movieApi.getSimilarMovies(movieId);
        setMovies(response.data.results.slice(0,10))
      }catch (error) {
        console.error('Error fetching similar movies:', error)
      }finally{
        setLoading(false)
      }
    }

    fetchSimilarMovies();
  },[movieId])


  if (loading) {
    return (
      <div className="mb-12">
        <h2 className="text-white text-2xl font-bold mb-6">Benzer Filmler</h2>
        <div className="flex gap-3 overflow-x-auto pb-4">
          {[...Array(6)].map((_, index) => (
            <MovieCardSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }


   if (movies.length === 0) {
    return null;
  }

  return (
    <div className="mb-12">
      <h2 className="text-white text-2xl font-bold mb-6">Benzer Filmler</h2>
      <div className="flex gap-3 overflow-hidden pb-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default SimilarMovies