import React from 'react'

// Film Card Skeleton  
export function MovieCardSkeleton(){
    return (
        <div className="flex-shrink-0 w-40 sm:w-48 md:w-56">
            <div className="skeleton rounded-lg aspect-[2/3] mb-2"></div>
            <div className="skeleton h-4 w-3/4 rounded mb-2"></div>
            <div className="skeleton h-3 w-1/2 rounded"></div>
        </div>
    )
}

// Hero Section Skeleton
export function HeroSkeleton(){
    return (
        <div className="relative h-screen">
      <div className="skeleton absolute inset-0"></div>
      <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 lg:p-20">
        <div className="skeleton h-12 w-1/3 rounded mb-4"></div>
        <div className="skeleton h-6 w-2/3 rounded mb-2"></div>
        <div className="skeleton h-6 w-1/2 rounded mb-6"></div>
        <div className="flex gap-4">
          <div className="skeleton h-12 w-32 rounded"></div>
          <div className="skeleton h-12 w-32 rounded"></div>
        </div>
      </div>
    </div>
    )
}

// Movie Row Skeleton
export function MovieRowSkeleton(){
    return(
        <div className="mb-8">
      <div className="skeleton h-8 w-48 rounded mb-4"></div>
      <div className="flex gap-3 overflow-x-auto pb-4">
        {[...Array(6)].map((_, index) => (
          <MovieCardSkeleton key={index} />
        ))}
      </div>
    </div>
    )
}


// Movie Detail Skeleton
export function MovieDetailSkeleton(){
    return (
        <div className="min-h-screen">
      {/* Backdrop */}
      <div className="skeleton h-screen"></div>
      
      {/* Content */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="skeleton h-10 w-1/3 rounded mb-4"></div>
        <div className="skeleton h-6 w-full rounded mb-2"></div>
        <div className="skeleton h-6 w-3/4 rounded mb-6"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <div className="skeleton h-96 rounded-lg"></div>
          </div>
          <div>
            <div className="skeleton h-8 w-full rounded mb-4"></div>
            <div className="skeleton h-6 w-full rounded mb-2"></div>
            <div className="skeleton h-6 w-3/4 rounded"></div>
          </div>
        </div>
      </div>
    </div>
    )
}

// Generic Loading Spinner
export function LoadingSpinner(){
    return(
        <div className="flex justify-center items-center py-20">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-netflix-red"></div>
    </div>
    )
}

export default LoadingSpinner;