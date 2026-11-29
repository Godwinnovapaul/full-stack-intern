import { Link } from "react-router-dom";

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/30 z-20 md:hidden"
        />
      )}
      <div
        className={`w-48 bg-slate-50 border-r border-slate-200 p-5 flex flex-col min-h-screen flex-shrink-0 transition-transform duration-200 ease-in-out ${
          isOpen ? "fixed top-[53px] left-0 z-30 translate-x-0" : "hidden md:flex"
        }`}
      >
        <h2 className="font-bold text-base mb-3 text-slate-900">Menu</h2>

        <Link
          to="/"
          onClick={onClose}
          className="text-sm font-semibold text-slate-800 hover:text-black mt-2 transition"
        >
          Dashboard
        </Link>
        <Link
          to="/vendors"
          onClick={onClose}
          className="mt-3 text-sm text-slate-600 hover:text-black transition"
        >
          Vendors
        </Link>
        <Link
          to="/about"
          onClick={onClose}
          className="mt-3 text-sm text-slate-600 hover:text-black transition"
        >
          About
        </Link>
        <Link
          to="/setting"
          onClick={onClose}
          className="mt-3 text-sm text-slate-600 hover:text-black transition"
        >
          Settings
        </Link>
        <Link
          to="/login"
          onClick={onClose}
          className="mt-3 text-sm text-slate-600 hover:text-black transition"
        >
          Login
        </Link>
        <Link
          to="/crash"
          onClick={onClose}
          className="mt-3 text-sm text-slate-600 hover:text-black transition"
        >
          Crash Test
        </Link>
      </div>
    </>
  );
};

export default Sidebar;
