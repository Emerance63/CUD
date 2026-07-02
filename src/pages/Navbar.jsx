import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
    navigate("/login");
  };

  return (
    <nav className="bg-slate-900 border-b border-slate-800 text-white px-6 py-4 sticky top-0 z-50 shadow-lg">
      <div className="flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="bg-gradient-to-tr from-violet-600 to-blue-500 text-white font-extrabold text-lg px-3 py-1 rounded-xl shadow-md group-hover:scale-105 transition-transform">
            S
          </span>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            Story App
          </span>
        </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-5">
          <Link to="/" className="text-slate-300 hover:text-white font-medium transition-colors">Stories</Link>
          {isAuthenticated ? (
            <>
              <Link to="/add-story" className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white px-4 py-1.5 rounded-xl font-medium text-sm">
                + Add Story
              </Link>
              <span className="text-sm text-slate-400 max-w-[150px] truncate">{user?.email}</span>
              <button onClick={handleLogout} className="border border-slate-700 hover:bg-slate-800 text-slate-300 hover:text-white px-3.5 py-1.5 rounded-xl text-sm font-medium transition-all">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-slate-300 hover:text-white font-medium text-sm">Sign In</Link>
              <Link to="/register" className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-xl font-medium text-sm border border-slate-700">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-slate-300 hover:text-white focus:outline-none">
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-3 pb-2">
          <Link to="/" onClick={() => setMenuOpen(false)} className="text-slate-300 hover:text-white font-medium">Stories</Link>
          {isAuthenticated ? (
            <>
              <Link to="/add-story" onClick={() => setMenuOpen(false)} className="bg-gradient-to-r from-violet-600 to-blue-600 text-white px-4 py-2 rounded-xl font-medium text-sm text-center">
                + Add Story
              </Link>
              <span className="text-sm text-slate-400 truncate">{user?.email}</span>
              <button onClick={handleLogout} className="border border-slate-700 text-slate-300 px-3.5 py-1.5 rounded-xl text-sm font-medium text-left">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="text-slate-300 hover:text-white font-medium text-sm">Sign In</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="bg-slate-800 text-white px-4 py-2 rounded-xl font-medium text-sm border border-slate-700 text-center">
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
