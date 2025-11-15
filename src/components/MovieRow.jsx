import React, { useState, useEffect } from 'react';
import MovieCard from './MovieCard';
import { MovieCardSkeleton } from './Loading';

const MovieRow = ({ title, fetchFunction }) => {

  const [movies, setMovies] = useState([]);
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState(null)

  useEffect(() => {
    const fetchMovies = async () => {
        try {
            setLoading(true)
            const response = await fetchFunction();
            setMovies(response.data.results);
            setError(null)
        }catch(err) {
            console.error('error fetching movies', err)
            setError('Filmler yüklenirken bir hata oluştu')
        }finally{
            setLoading(false)
        }
    ;}

    fetchMovies();
  },[fetchFunction])


  //Error
    if (error) {
    return (
      <div className="mb-8">
        <h2 className="text-white text-xl sm:text-2xl font-bold mb-4">{title}</h2>
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className='mb-8'>
        <h2 className="text-white text-xl sm:text-2xl font-bold mb-4 px-4 sm:px-6 lg:px-8">
        {title}
        <hr className='bg-amber-900'/>
      </h2> 

      <div className='relative'>
        <div className='flex gap-3 overflow-x-clip pb-4 px-4 sm:px-6 lg:px-8 scrollbar-hidden'>
            {loading ? (
                [...Array(6)].map((_, index) => (
                    <MovieCardSkeleton key={index}/>
                ))
            ): (
                movies.map((movie) => (
                    <MovieCard key={movie.id} movie={movie}/>
                ))
            )}
        </div>
      </div>
    </div>
  )
}

export default MovieRow