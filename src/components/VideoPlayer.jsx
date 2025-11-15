import React, { useState, useEffect } from 'react';
import { movieApi } from '../services/tmdbApi';

function VideoPlayer({ movieId }) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        const response = await movieApi.getMovieVideos(movieId);
        const allVideos = response.data.results;
        
        // Trailerları filtrele, yoksa ilk videoyu al
        const trailers = allVideos.filter(
          (video) => video.type === 'Trailer' && video.site === 'YouTube'
        );
        
        setVideos(trailers.length > 0 ? trailers : allVideos.slice(0, 3));
        
        // İlk videoyu seç
        if (trailers.length > 0 || allVideos.length > 0) {
          setSelectedVideo(trailers[0] || allVideos[0]);
        }
      } catch (error) {
        console.error('Error fetching videos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [movieId]);

  if (loading) {
    return (
      <div className="mb-12">
        <h2 className="text-white text-2xl font-bold mb-6">Fragmanlar & Videolar</h2>
        <div className="skeleton aspect-video rounded-lg"></div>
      </div>
    );
  }

  if (videos.length === 0) {
    return null;
  }

  return (
    <div className="mb-12">
      <h2 className="text-white text-2xl font-bold mb-6">Fragmanlar & Videolar</h2>
      
      {/* Main Video Player */}
      {selectedVideo && (
        <div className="mb-4">
          <div className="aspect-video rounded-lg overflow-hidden bg-black">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${selectedVideo.key}`}
              title={selectedVideo.name}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
          <p className="text-white mt-2 font-semibold">{selectedVideo.name}</p>
        </div>
      )}

      {/* Video Thumbnails */}
      {videos.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {videos.map((video) => (
            <div
              key={video.id}
              onClick={() => setSelectedVideo(video)}
              className={`flex-shrink-0 w-64 cursor-pointer transition-all ${
                selectedVideo?.id === video.id
                  ? 'ring-2 ring-netflix-red'
                  : 'hover:ring-2 hover:ring-white/50'
              }`}
            >
              <div className="aspect-video rounded-lg overflow-hidden bg-black relative">
                <img
                  src={`https://img.youtube.com/vi/${video.key}/hqdefault.jpg`}
                  alt={video.name}
                  className="w-full h-full object-cover"
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/50 transition-all">
                  <div className="w-12 h-12 bg-netflix-red rounded-full flex items-center justify-center">
                    <span className="text-white text-2xl">▶</span>
                  </div>
                </div>
              </div>
              <p className="text-white text-sm mt-2 line-clamp-2">{video.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default VideoPlayer;