import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname === "/" || location.pathname === "/signup") {
    return null;
  }

  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-blue-950 text-amber-50 shadow-lg">
      {/* Logo */}
      <h1 className="font-bold text-2xl flex items-center gap-2">
        <span className="text-amber-300 text-3xl">📚</span>
        <span className="tracking-wide">Library</span>
      </h1>

      {/* Right Section */}
      <div className="flex items-center gap-10">
        {role === "admin" ? (
          <>
            <Link
              to="/admin"
              className="font-medium hover:text-amber-300 transition-colors"
            >
              Admin Dashboard
            </Link>

            <button
              onClick={logout}
              className="bg-amber-300 text-amber-900 px-5 py-2 rounded-md font-semibold hover:bg-amber-200 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            {/* Navigation Links */}
            <div className="flex items-center gap-10 text-lg">
              <Link
                to="/home"
                className="relative hover:text-amber-300 transition after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-amber-300 after:transition-all hover:after:w-full"
              >
                Home
              </Link>

              <Link
                to="/rentals"
                className="relative hover:text-amber-300 transition after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-amber-300 after:transition-all hover:after:w-full"
              >
                Rentals
              </Link>

              <Link
                to="/profile"
                className="relative hover:text-amber-300 transition after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-amber-300 after:transition-all hover:after:w-full"
              >
                Profile
              </Link>
            </div>

            {/* Logout */}
            <button
              onClick={logout}
              className="bg-amber-300 text-amber-900 px-5 py-2 rounded-md font-semibold hover:bg-amber-200 transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
