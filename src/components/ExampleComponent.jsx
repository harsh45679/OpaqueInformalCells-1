
import React from 'react'

function ExampleComponent() {
  return (
    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
      <h3 className="text-lg font-semibold mb-2">Example Component</h3>
      <p>This component proves that Tailwind CSS is working in all components!</p>
      <div className="mt-4 flex space-x-2">
        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm">Red</span>
        <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm">Yellow</span>
        <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-sm">Purple</span>
      </div>
    </div>
  )
}

export default ExampleComponent
