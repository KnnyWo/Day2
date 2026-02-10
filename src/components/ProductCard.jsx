export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      <h2 className="text-lg font-bold">{product.name}</h2>
      <p className="text-gray-600">₱{product.price}</p>

      <button className="mt-3 bg-black text-white px-4 py-2 w-full">
        View Details
      </button>
    </div>
  )
}
