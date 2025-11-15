import React, {useState, useEffect} from 'react';
import {Link, useNavigate} from 'react-router-dom';
import { FiSearch, FiHeart } from 'react-icons/fi';
import { useFavorites } from '../context/FavoritesContext';


const Navbar = () => {

 const [isScrolled, setIsScrolled] = useState(false);
 const [searchQuery,setSearchQuery] = useState('');
 const [showSearch, setShowSearch] = useState(false);
 const navigate = useNavigate();
 const { favorites } = useFavorites();

 useEffect(() => {
  const handleScroll = () => {
    if(window.scrollY > 0){
      setIsScrolled(true)
    }else{
      setIsScrolled(false)
    }
  }

  window.addEventListener('scroll',handleScroll)

  return () => {
    window.removeEventListener('scroll', handleScroll)
  }

 },[])


 const handleSearch = (e) => {
  e.preventDefault();
  if(searchQuery.trim()){
    navigate(`/search?query=${searchQuery}`)
    setSearchQuery('');
    setShowSearch(false);
  }
 }


  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-gray-100/80' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}>
      <div className='max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-16 sm:h-20'>
          {/* Logo */}
          <Link to='/' className='flex items-center'>
            <span className='text-red-900 text-2xl sm:text-3xl font-bold tracking-tight'>
              NETFLIX
            </span>
          </Link>

          {/* Navigation Links - Desktop */}
          <div className='hidden md:flex items-center space-x-6 lg:space-x-8'>
            <Link to="/" 
             className='text-white hover:text-gray-300 transition-colors text-sm font-medium'
            >Ana Sayfa
            </Link>
            <Link to="/favorites"
             className='text-white hover:text-gray-300 transition-colors text-sm font-medium flex items-center gap-2'
            >Favorites
            {favorites.length > 0 && (
              <span className='bg-netflix-red text-white text-xs px-2 py-0.5 rounded-full'>
                {favorites.length}
              </span>
            )}
            </Link>
          </div>
          {/* Right Side - Search & Favorites */}
          <div className='flex items-center gap-3 sm:gap-4'>
            {/* Search */}
            <div className='relative'>
              {showSearch ? (
                <form onSubmit={handleSearch} className='flex items-center'>
                  <input
                    type='text'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder='Film ara...'
                    className='bg-black/70 border border-white/30 text-white px-4 py-2 rounded-md focus:outline-none focus:border-white transition-all w-48 sm:w-64'
                    autoFocus
                  />
                  <button
                   type='button'
                   onClick={()=> setShowSearch(false)}
                   className='ml-2 text-white hover:text-gray-300'
                  >X</button>
                </form>
              ) : (
                <button
                 onClick={() => setShowSearch(true)}
                 className='text-white hover:text-gray-300 transition-colors p-2'
                >
                  <FiSearch size={20} />
                </button>
              )}
            </div>

            {/* Favorites Icon - Mobile */}

            <Link
              to="/favorites"
              className='md:hidden relative text-white hover:text-gray-300 transition-colors p-2'
            ><FiHeart size={20} />
              {favorites.length > 0 && (
                <span className='absolute -top-1 -right-1 bg-netflix-red text-white text-xs w-5 h-5 flex items-center justify-center rounded-full'>
                  {favorites.length}
                </span>
              )}
            </Link>
            {/* User Avatar */}
              <div className='w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-netflix-red to-orange-600 rounded-md flex items-center justify-center'>
                <span className='text-white text-sm sm:text-base font-bold'>C</span>
              </div>
          </div>
        </div>
      </div>    
    </nav>
  )
}

export default Navbar