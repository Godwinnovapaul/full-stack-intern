import { Link } from "react-router-dom";

const Navbar = ({ onToggleSidebar }) => {
  return (
    <nav className="bg-slate-100 text-slate-800 border-b border-slate-200 px-6 py-3.5 flex justify-between items-center sticky top-0 z-30">
      <div className="flex items-center gap-3">
        {onToggleSidebar && (
          <button
            onClick={onToggleSidebar}
            className="md:hidden p-1 rounded hover:bg-slate-200 text-slate-700 cursor-pointer"
            aria-label="Toggle menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        )}
        <Link to="/" className="text-xl font-bold tracking-tight text-slate-900 hover:text-black transition">
          Event Vendor Booking System
        </Link>
      </div>

      <div className="flex items-center gap-6 font-medium text-sm">
        <Link to="/" className="text-slate-600 hover:text-black transition">
          Dashboard
        </Link>
        <Link to="/vendors" className="text-slate-600 hover:text-black transition">
          Vendors
        </Link>
        <Link to="/about" className="text-slate-600 hover:text-black transition">
          About
        </Link>
        <Link to="/setting" className="text-slate-600 hover:text-black transition">
          Settings
        </Link>
        <Link to="/login" className="text-slate-700 hover:text-black uppercase font-semibold tracking-wide transition">
          LOGIN
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
