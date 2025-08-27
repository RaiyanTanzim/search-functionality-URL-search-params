import React from 'react'

export default function ({post}) {
  return (
    <div className="p-6 bg-white rounded-lg shadow-lg border border-gray-300">
        <h2 className='text-xl font-semibold text-gray-800 '>{post.title}</h2>
        <p>{post.content}</p>
    </div>
  )
}
