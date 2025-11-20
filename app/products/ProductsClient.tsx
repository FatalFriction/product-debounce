'use client'
import { useState, useEffect, useMemo } from 'react'

type Product = {
  id: number
  title: string
  price: number
  thumbnail: string
}

export default function ProductsClient({ initialProducts }: { initialProducts: Product[] }) {
  const [searchTerm, setSearchTerm] = useState("")
  const [page, setPage] = useState(1)
  const itemsPerPage = 10

  useEffect(() => {
  const timer = setTimeout(() => setPage(1), 400)
  return () => clearTimeout(timer)
  }, [searchTerm])

  const filtered = useMemo(() => {
    if (!searchTerm) return initialProducts

    const lower = searchTerm.toLowerCase()
    return initialProducts.filter(p =>
      p.title.toLowerCase().includes(lower) ||
      p.price.toString().includes(searchTerm)
    )
  }, [initialProducts, searchTerm])

  const paginated = useMemo(() => {
    const start = (page - 1) * itemsPerPage
    return filtered.slice(start, start + itemsPerPage)
  }, [filtered, page])

  const totalPages = Math.ceil(filtered.length / itemsPerPage)

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <input
        type="text"
        placeholder="Cari title atau harga..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full max-w-md px-4 py-3 border rounded-lg mb-8 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        {paginated.map(product => (
          <div key={product.id} className="bg-white rounded-lg shadow hover:shadow-lg transition">
            <img src={product.thumbnail} alt={product.title} className="w-full h-48 object-cover rounded-t-lg" />
            <div className="p-4">
              <h3 className="font-medium text-gray-800 line-clamp-2">{product.title}</h3>
              <p className="text-xl font-bold text-blue-600 mt-2">${product.price}</p>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-10">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-5 py-2 border rounded disabled:opacity-50"
          >
            Previous
          </button>

          <span className="font-medium">
            Page {page} of {totalPages}
          </span>

          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-5 py-2 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}