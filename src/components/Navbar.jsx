
function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-8 py-5">
      <h2>AI Mock Interview</h2>
      <div>
  <button className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition">
  Login
  </button>
  <button className="ml-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
  Sign Up
  </button>
</div>
    </nav>
  )
}

export default Navbar