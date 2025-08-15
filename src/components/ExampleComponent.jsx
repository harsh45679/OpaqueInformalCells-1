
function ExampleComponent() {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-semibold text-purple-700 mb-4">
        Example Component
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-lg">
          <h4 className="font-bold mb-2">Card 1</h4>
          <p className="text-sm opacity-90">
            This card demonstrates Tailwind's gradient utilities and responsive grid layout.
          </p>
        </div>
        <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-4 rounded-lg">
          <h4 className="font-bold mb-2">Card 2</h4>
          <p className="text-sm opacity-90">
            Tailwind CSS is working perfectly in this separate component file!
          </p>
        </div>
      </div>
      <button className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
        Interactive Button
      </button>
    </div>
  )
}

export default ExampleComponent
