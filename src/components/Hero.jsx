import React, {useEffect, useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlay, FiInfo, FiHeart } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { movieApi } from '../services/tmdbApi';
import { getImageUrl, BACKDROP_SIZE } from '../utils/constants';
import { useFavorites } from '../context/FavoritesContext';
import { HeroSkeleton } from './Loading';

const Hero = () => {

 const [movie,setMovie] = useState(null);
 const [loading,setLoading] = useState(true)
 const navigate = useNavigate();
 const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();

 useEffect(() => {
    const fetchHeroMovie = async () => {
        try {
            setLoading(true)
            const response = await movieApi.getTrending();
            const movies = response.data.results;
            const randomMovie = movies[Math.floor(Math.random() * movies.length)]
            setMovie(randomMovie)
        }catch (error) {
            console.error('Error fetching hero movie:', error)
        }finally{
            setLoading(false)
        }
    }
    fetchHeroMovie();
 },[]);


 const isInFavorites = movie ? isFavorite(movie.id) : false;

 const handleFavoriteClick = () => {
    if (!movie) return;

    if(isInFavorites){
        removeFromFavorites(movie.id)
    }else {
        addToFavorites({
            id: movie.id,
            title: movie.title,
            poster_path: movie.poster_path,
            vote_average: movie.vote_average,
            release_date: movie.release_date,
        })
    }
 }

 //loading
   if (loading) {
    return <HeroSkeleton />;
  }

  // Film yoksa
  if (!movie) {
    return null;
  }


   // Açıklamayı kısalt
  const truncateText = (text, maxLength) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
  };

  return (
    <div className='relative h-[70vh] sm:h-[80vh] lg:h-screen'>
        {/* Backdrop Image */}
        <div className='absolute inset-0'>
            <img 
             src={getImageUrl(movie.backdrop_path, BACKDROP_SIZE)}
             alt={movie.title}
             className='w-full h-full object-cover'
            />
            {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-netflix-black/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-netflix-black/80 via-transparent to-transparent"></div>
        </div>

        {/*Content */}
        <div className='relative h-full flex items-end pb-20 sm:pb-32'>
            <div className='max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 w-full'>
                <div className='max-w-2xl'>
                    <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4'>
                        {movie.title}
                    </h1>

                    {/* Meta Info */}
                    <div className='flex items-center gap-4 mb-4'>
                        <span className='text-green-500 font-semibold'>
                            {movie.vote_average ? `${(movie.vote_average * 10).toFixed(0)}% Eşleşme` : 'N/A'}
                        </span>
                        {movie.release_date && (
                            <span className='text-white'>
                                {new Date(movie.release_date).getFullYear()}
                            </span>
                        )}
                    </div>

                    {/* Overview */}
                    <p className='text-white text-sm sm:text-base lg:text-lg mb-6 leading-relaxed'>
                        {truncateText(movie.overview, 200)}
                    </p>

                    {/* Buttons */}
                    <div className='flex flex-wrap gap-3'>
                        {/* Play Button */}
                        <button onClick={() => navigate(`/movie/${movie.id}`)}
                         className='flex items-center gap-2 bg-white text-black px-6 py-3 rounded-md font-semibold hover:bg-white/80 transition-all'    
                        >
                         <FiPlay size={24} />
                        <span>Oynat</span>   
                        </button>

                        {/* More Info Button */}
                        <button 
                         onClick={()=> navigate(`/movie/${movie.id}`)}
                         className='flex items-center gap-2 bg-gray-500/70 text-white px-6 py-3 rounded-md font-semibold hover:bg-gray-500/50 transition-all'
                        >
                         <FiInfo size={24} />
                         <span>Daha Fazla Bilgi</span>
                        </button>

                        {/* Favorite Button */}
                        <button
                         onClick={handleFavoriteClick}
                         className='flex items-center justify-center w-12 h-12 bg-gray-500/70 text-white rounded-md hover:bg-gray-500/50 transition-all'
                        >
                            {isInFavorites ? (
                                <FaHeart className='text-netflix-red' size={24}/>
                            ): (
                                <FiHeart size={24}/>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Hero