
import React, { useState } from 'react'

function ExampleComponent() {
  const [count, setCount] = useState(0)

  return (
    <div className="mt-6 p-4 border border-gray-200 rounded-lg">
      <h2 className="text-2xl font-semibold text-purple-600 mb-4">
        Example Component
      </h2>
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setCount(count + 1)}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors"
        >
          Count: {count}
        </button>
        <button 
          onClick={() => setCount(0)}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors"
        >
          Reset
        </button>
      </div>
      <p className="mt-4 text-sm text-gray-600">
        This component demonstrates Tailwind CSS working in a separate component file.
      </p>
    </div>
  )
}

export default ExampleComponent
