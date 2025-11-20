import ProductsClient from './ProductsClient'

async function getProducts() {
  const res = await fetch('https://dummyjson.com/products?limit=100', {
    next: { revalidate: 3600 }
  })

  if (!res.ok) throw new Error('Failed to fetch products')

  const data = await res.json()
  return data.products.map((p: any) => ({
    id: p.id,
    title: p.title,
    price: p.price,
    thumbnail: p.thumbnail
  }))
}

export default async function ProductsPage() {
  const products = await getProducts()

  return <ProductsClient initialProducts={products} />
}