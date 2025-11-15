import React, {useState, useEffect} from 'react';
import { movieApi } from '../services/tmdbApi';
import { BACKDROP_SIZE, getImageUrl, PROFILE_SIZE } from '../utils/constants';

const Cast = ({ movieId }) => {

  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCast = async() => {
      try {
        setLoading(true);
        const response = await movieApi.getMovieCredits(movieId);
        setCast(response.data.cast.slice(0,10));
      }catch (error) {
        console.error('Error fetching cast:', error)
      }finally{
        setLoading(false)
      }
    }

    fetchCast();
  }, [movieId]);

  if(loading){
    return (
      <div className="mb-12">
        <h2 className="text-white text-2xl font-bold mb-6">Oyuncular</h2>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="flex-shrink-0 w-32">
              <div className="skeleton w-32 h-32 rounded-full mb-2"></div>
              <div className="skeleton h-4 w-full rounded mb-1"></div>
              <div className="skeleton h-3 w-3/4 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (cast.length === 0) {
    return null;
  }

  return (
    <div className='mb-12'>
      <h2 className='text-white text-2xl font-bold mb-6'>Oyuncular</h2>
      <div className='flex gap-4 overflow-x-auto pb-4'>
        {cast.map((person)=> (
          <div key={person.id} className='flex-shrink-0 w-32 text-center'>
            {/* Profile Image */}
            <div className='w-32 h-32 rounded-full overflow-hidden mb-3 bg-gray-500'>
              {person.profile_path ? (
                <img 
                 src={getImageUrl(person.profile_path, PROFILE_SIZE)}
                 alt={person.name}
                 className='w-full h-full object-cover'
                />
              ) : (
                <div className='w-full h-full flex items-center justify-center text-gray-500 text-4xl'>
                  👤
                </div>
              )}
            </div>
            {/* Name */}
            <p className="text-white font-semibold text-sm mb-1 line-clamp-2">
              {person.name}
            </p>
            {/* Character */}
            <p className="text-gray-400 text-xs line-clamp-2">
              {person.character}
            </p>
          </div>
        ))}
      </div>
    </div>
  ) 
}

export default Cast