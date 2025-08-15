
import React from 'react'
import ExampleComponent from './components/ExampleComponent'

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
          React + Tailwind CSS Setup
        </h1>
        <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
          <p className="text-lg text-gray-700 mb-4">
            Welcome to your React + Vite + Tailwind CSS project!
          </p>
          <ExampleComponent />
        </div>
      </div>
    </div>
  )
}

export default App
