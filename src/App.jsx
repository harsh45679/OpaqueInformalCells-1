
import React from 'react'
import ExampleComponent from './components/ExampleComponent'

function App() {
  return (
    <div className="min-h-screen bg-blue-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-900 mb-8 text-center">
          React + Tailwind CSS Setup
        </h1>
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Welcome to your React app!
          </h2>
          <p className="text-gray-600 mb-4">
            This is a simple React application with Tailwind CSS working properly.
          </p>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Click me!
          </button>
        </div>
        <ExampleComponent />
      </div>
    </div>
  )
}

export default App
