import React from 'react'

export default function SkeletonCard(){
  return (
    <div className="animate-pulse">
      <div className="h-40 bg-gray-200 rounded mb-2" />
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-1" />
      <div className="h-4 bg-gray-200 rounded w-1/2" />
    </div>
  )
}
