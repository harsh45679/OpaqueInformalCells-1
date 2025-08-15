
import ExampleComponent from './components/ExampleComponent'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          React + Tailwind CSS Demo
        </h1>
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            App.jsx Component
          </h2>
          <p className="text-gray-600 leading-relaxed">
            This is the main App component styled with Tailwind CSS. 
            The gradient background, responsive layout, and card design 
            are all created using Tailwind utility classes.
          </p>
        </div>
        <ExampleComponent />
      </div>
    </div>
  )
}

export default App
