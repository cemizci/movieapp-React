import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiHeart, FiStar } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { useFavorites } from '../context/FavoritesContext';
import { getImageUrl } from '../utils/constants';

function MovieCard({ movie }){
    const navigate = useNavigate();
    const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();

    const isInFavorites = isFavorite(movie.id);

    const handleCardClick = () => {
        navigate(`/movie/${movie.id}`)
    };


    const handleFavoriteClick = (e) => {
        e.stopPropagation();

        if(isInFavorites){
            removeFromFavorites(movie.id)
        }else{
            addToFavorites({
                id: movie.id,
                title: movie.title,
                poster_path: movie.poster_path,
                vote_average: movie.vote_average,
                release_date: movie.release_date,
            })
        }
    }

    return (
        <div
         onClick={handleCardClick}
         className='flex-shrink-0 w-40 sm:w-48 md:w-56 cursor-pointer group relative'
        >
            {/* Film Posteri */}
            <div className='relative overflow-hidden rounded-lg aspect-[2/3] mb-2'>
                <img
                 src={getImageUrl(movie.poster_path)}
                 alt={movie.title}
                 className='w-full h-full object-cover transition-transform duration-300 group-hover:scale-105'
                 loading='lazy'
                />

                {/* Overlay - Hover'da göster */}
                <div className='absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4'>
                    <div className='flex items-center gap-1 text-yellow-400 mb-2'>
                        <FiStar size={16} />
                        <span className='text-white text-sm font-semibold'>
                            {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
                        </span>
                    </div>
                    {/* Yıl */}
                    {movie.release_date && (
                        <p className='text-gray-300 text-xs'>
                            {new Date(movie.release_date).getFullYear()}    
                        </p>
                    )}
                </div>
                
                {/* Favori Butonu */}
                  <button
                   onClick={handleFavoriteClick}
                   className='absolute top-2 right-2 p-2 bg-black/30 rounded-full opacity-0 cursor-pointer group-hover:opacity-100 transition-all duration-300 hover:scale-110 z-10'
                  >
                    {isInFavorites ? (
                        <FaHeart className='text-red-900' size={18}/>
                    ): (
                         <FiHeart className="text-white" size={18} />
                    )}
                  </button>  
            </div>

            <h3 className='text-white text-sm font-medium line-clamp-2 group-hover:text-gray-300 transition-colors'>
              {movie.title}          
            </h3>
        </div>
    )
}

export default MovieCard;