import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-gray-800">

        <h1 className="text-3xl font-bold text-cyan-400">
          FocusFlow
        </h1>

        <div className="flex gap-5">

          <Link to="/login">
            <button className="border border-gray-600 px-5 py-2 rounded-xl hover:bg-gray-800 transition">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="bg-cyan-500 px-5 py-2 rounded-xl hover:bg-cyan-600 transition">
              Register
            </button>
          </Link>

        </div>

      </nav>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center mt-32 px-5">

        <h1 className="text-6xl md:text-7xl font-bold leading-tight max-w-5xl">

          Manage Your Time <br />

          <span className="text-cyan-400">
            With AI Precision
          </span>

        </h1>

        <p className="text-gray-400 mt-8 text-xl max-w-2xl leading-relaxed">

          Smart scheduling, productivity tracking,
          focus sessions, analytics, and AI planning —
          all in one productivity platform.

        </p>

        <Link to="/dashboard">

          <button className="bg-cyan-500 px-8 py-4 rounded-2xl text-lg mt-10 hover:bg-cyan-600 transition">
            Open Dashboard
          </button>

        </Link>

      </div>

    </div>
  )
}