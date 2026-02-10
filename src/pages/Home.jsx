import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div className="w-full">

      <section className="bg-gray-100 py-20 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Oakland Living
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto mb-6">
          Quality handcrafted furniture designed to bring comfort, style,
          and durability into your home.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/signup"
            className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition"
          >
            Shop Now
          </Link>

          <Link
            to="/login"
            className="border border-black px-6 py-3 rounded hover:bg-black hover:text-white transition"
          >
            Login
          </Link>
        </div>
      </section>

    
      <section className="py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Our Furniture Collection
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border rounded-lg p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">Chairs</h3>
            <p className="text-gray-600">
              Comfortable and stylish chairs for every room.
            </p>
          </div>

          <div className="border rounded-lg p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">Tables</h3>
            <p className="text-gray-600">
              Dining and work tables made from premium wood.
            </p>
          </div>

          <div className="border rounded-lg p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">Sofas</h3>
            <p className="text-gray-600">
              Modern sofas designed for comfort and elegance.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Why Choose Oakland Living?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="text-center">
            <h3 className="font-semibold text-lg mb-2">Premium Quality</h3>
            <p className="text-gray-600">
              We use high-quality materials built to last.
            </p>
          </div>

          <div className="text-center">
            <h3 className="font-semibold text-lg mb-2">Modern Design</h3>
            <p className="text-gray-600">
              Furniture that fits modern and classic homes.
            </p>
          </div>

          <div className="text-center">
            <h3 className="font-semibold text-lg mb-2">Affordable Prices</h3>
            <p className="text-gray-600">
              Stylish furniture at reasonable prices.
            </p>
          </div>
        </div>
      </section>
      <footer className="bg-black text-white text-center py-6">
        <p>© 2026 Oak & Home Furniture. All rights reserved.</p>
      </footer>
    </div>
  )
}
