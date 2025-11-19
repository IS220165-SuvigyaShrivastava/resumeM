import { Outlet, Link } from "react-router-dom";

export default function RootLayout() {
  return (
    <div>
      {/* ✅ Updated Gradient Navbar */}
      <nav className="w-full fixed top-0 left-0 z-50 bg-gradient-to-r from-blue-100 via-white to-blue-100 shadow-md backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-extrabold text-blue-600 tracking-wide hover:scale-105 transition duration-300"
          >
            Resume Matcher
          </Link>

          {/* Menu Items */}
          <div className="flex gap-8 text-lg font-medium">
            <NavItem to="/" label="Home" />
            <NavItem to="/about" label="About" />
            <NavItem to="/upload" label="Upload" />
            <NavItem to="/result" label="Result" />
            <NavItem to="/login" label="Login" />
            <NavItem to="/signup" label="Signup" />
          </div>
        </div>
      </nav>

      {/* ✅ Page Content (reduced padding so no big gap) */}
      <main className="pt-20">
        <Outlet />
      </main>
    </div>
  );
}

/* ✅ Reusable Nav Item Component */
function NavItem({ to, label }) {
  return (
    <Link
      to={to}
      className="hover:text-blue-600 transition duration-200 hover:underline underline-offset-4"
    >
      {label}
    </Link>
  );
}
