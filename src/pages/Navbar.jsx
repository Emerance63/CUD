import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="bg-slate-900 border-b border-slate-800 text-white px-6 py-4 flex justify-between items-center shadow-lg sticky top-0 z-50">
      <Link to="/" className="flex items-center gap-2 group">
        <span className="bg-gradient-to-tr from-violet-600 to-blue-500 text-white font-extrabold text-lg px-3 py-1 rounded-xl shadow-md group-hover:scale-105 transition-transform">
          S
        </span>
        <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
          Story App
        </span>
      </Link>

      <div className="flex items-center gap-5">
        <Link to="/" className="text-slate-300 hover:text-white font-medium transition-colors">Stories</Link>

        {isAuthenticated ? (
          <>
            <Link to="/add-story"
              className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white px-4 py-1.5 rounded-xl font-medium text-sm">
              + Add Story
            </Link>
            <span className="text-sm text-slate-400">{user?.email}</span>
            <button onClick={handleLogout}
              className="border border-slate-700 hover:bg-slate-800 text-slate-300 hover:text-white px-3.5 py-1.5 rounded-xl text-sm font-medium transition-all">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-slate-300 hover:text-white font-medium text-sm">Sign In</Link>
            <Link to="/register"
              className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-xl font-medium text-sm border border-slate-700">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
