import React, {useState, useEffect} from 'react';
import { FiStar } from 'react-icons/fi';
import { movieApi } from '../services/tmdbApi';

const Reviews = ({ movieId }) => {

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedReviews, setExpandedReviews] = useState([]);


  useEffect(() => {
    const fetchReviews = async() => {
      try {
        setLoading(true);
      const response = await movieApi.getMovieReviews(movieId);
      setReviews(response.data.results.slice(0,5))
      }catch (error) {
        console.error('Error fetching reviews:', error)
      }finally{
        setLoading(false)
      }
    }

    fetchReviews();
  }, [movieId]);


  const toggleExpand = (reviewId) => {
    setExpandedReviews((prev) => {
      prev.includes(reviewId)
      ? prev.filter((id) => id !== reviewId)
      : [...prev, reviewId]
    })
  }


  const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...'
  }
  
  if(loading){
    return (
      <div className="mb-12">
        <h2 className="text-white text-2xl font-bold mb-6">Kullanıcı Yorumları</h2>
        <div className="space-y-4">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="bg-netflix-darkGray rounded-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="skeleton w-12 h-12 rounded-full"></div>
                <div className="flex-1">
                  <div className="skeleton h-5 w-32 rounded mb-2"></div>
                  <div className="skeleton h-4 w-24 rounded"></div>
                </div>
              </div>
              <div className="skeleton h-4 w-full rounded mb-2"></div>
              <div className="skeleton h-4 w-3/4 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (reviews.length === 0) {
    return null;
  }


  return (
    <div className='mb-12'>
      <h2 className='text-white text-2xl font-bold mb-6'>Kullanıcı Yorumları</h2>
      <div className='space-y-4'>
        {reviews.map((review) => {
          const isExpanded = expandedReviews.includes(review.id);
          const content = review.content;
          const shouldTruncate = content.length > 400;

          return(
            <div
              key={review.id}
              className='bg-netflix-darkGray rounded-lg p-6 hover:bg-netflix-lightGray transition-colors'
            >
               {/* Author Info */}
               <div className='flex items-start gap-4 mb-4'>
                  {/* Avatar */}
                  <div className='w-12 h-12 rounded-full bg-netflix-red flex items-center justify-center flex-shrink-0'>
                    <span className='text-white text-lg font-bold'>
                      {review.author.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  
                  {/* Author Details */}
                  <div className='flex-1'>
                    <h3 className='text-white font-semibold'>{review.author}</h3>
                    <div className='flex items-center gap-2 mt-1'>
                      {review.author_details.rating && (
                        <div className='flex items-center gap-1 text-yellow-400'>
                            <FiStar size={16} fill="currentColor" />
                        <span className="text-white text-sm font-semibold">
                          {review.author_details.rating}/10
                        </span>
                        </div>
                      )}
                      <span className="text-gray-400 text-sm">
                      {new Date(review.created_at).toLocaleDateString('tr-TR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                    </div>
                  </div>
               </div>

               {/* Review Content */}
               <p className='text-gray-300 leading-relaxed whitespace-pre-line'>
                    {isExpanded || !shouldTruncate
                    ? content
                    : truncateText(content, 400)}
               </p>
               
               {/* Read More Button */}
               {shouldTruncate && (
                <button
                  onClick={() => toggleExpand(review.id)}
                  className='text-netflix-red hover:text-red-400 font-semibold mt-2 transition-colors'
                >
                  {isExpanded ? 'Daha az Göster' : 'Devamını Oku'}
                </button>
               )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Reviews