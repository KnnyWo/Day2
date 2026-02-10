
export default function Checkout() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Checkout</h1>
      <input className="border p-2 w-full mt-2" placeholder="Address" />
      <button className="mt-4 bg-blue-600 text-white px-4 py-2">
        Place Order
      </button>
    </div>
  )
}
