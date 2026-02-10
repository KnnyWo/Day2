import { Link } from "react-router-dom"
import { supabase } from "../supabaseClient"

export default function Navbar({ user, setUser }) {
  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  return (
    <nav className="p-4 flex justify-between items-center bg-gray-100">
      <h1 className="text-xl font-bold"> Oakland Living</h1>

      <div className="flex items-center gap-3">
        {!user ? (
          <>
            <Link
              to="/login"
              className="px-4 py-2 border border-black rounded hover:bg-black hover:text-white transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
            >
              Sign Up
            </Link>
          </>
        ) : (
          <div className="flex items-center gap-3">
            <span className="font-semibold">Hello, {user.email}</span>
            <button
              onClick={handleLogout}
              className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-800"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
