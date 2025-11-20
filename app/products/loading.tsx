export default function Loading() {
  return (
    <div className="p-8">
      <div className="h-10 bg-gray-200 rounded w-80 mb-8 animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="bg-gray-100 rounded-lg p-4">
            <div className="bg-gray-300 h-48 rounded mb-4 animate-pulse" />
            <div className="h-6 bg-gray-200 rounded mb-2 animate-pulse" />
            <div className="h-8 bg-gray-200 rounded w-20 animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  )
}