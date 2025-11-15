import React from 'react'
import { createContext, useContext , useEffect, useState } from 'react'

const FavoritesContext = createContext();


export function FavoritesProvider({children}){
    const [favorites, setFavorites] = useState([]);

    useEffect(()=>{
        const savedFavorites = JSON.parse(localStorage.getItem('favoırites')) || [];
        setFavorites(savedFavorites)
    }, []);

    useEffect(() => {
        localStorage.setItem('favorites' , JSON.stringify(favorites))
    }, [favorites]);

    const addToFavorites = (movie) => {
        setFavorites(prev => {
            if(prev.find(item => item.id === movie.id)){
                return prev;
            }
            return [movie, ...prev]
        })
    };
    
    
    const removeFromFavorites = (movieId) => {
        setFavorites(prev => prev.filter(item => item.id !== movieId))
    };

    const isFavorite = (movieId) => {
        return favorites.some(item => item.id === movieId)
    }

    const clearFavorites = () => {
        setFavorites([])
    }

    const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    clearFavorites,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

export function useFavorites() {
  const context = useContext(FavoritesContext);
  
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  
  return context;
}

export default FavoritesContext;