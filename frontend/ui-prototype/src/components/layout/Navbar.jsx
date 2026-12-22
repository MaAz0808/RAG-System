
import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../common/Logo";

const links = [
  { name: "Home", path: "/" },
  { name: "Features", path: "/features" },
  { name: "About", path: "/about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-indigo-400 font-medium"
      : "text-slate-400 hover:text-white transition";

  return (
    <header className="sticky top-0 z-50 border-b
                       border-slate-800 bg-slate-950/90
                       backdrop-blur-xl">

      <nav className="mx-auto flex max-w-7xl items-center
                      justify-between px-6 py-4">

        <Logo />

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={linkStyle}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <Link
            to="/login"
            className="text-slate-300 hover:text-white"
          >
            Sign In
          </Link>

          <Link
            to="/register"
            className="flex items-center gap-2 rounded-xl
                       bg-indigo-600 px-5 py-3 font-medium
                       text-white hover:bg-indigo-500"
          >
            Get Started
            <ArrowRight size={17} />
          </Link>
        </div>

        <button
          className="text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

      </nav>

      {open && (
        <div className="flex flex-col gap-5 border-t
                        border-slate-800 p-6 md:hidden">

          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={linkStyle}
              onClick={() => setOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}

          <Link to="/login" onClick={() => setOpen(false)}>
            Sign In
          </Link>

          <Link
            to="/register"
            onClick={() => setOpen(false)}
            className="rounded-xl bg-indigo-600 p-3 text-center"
          >
            Get Started
          </Link>

        </div>
      )}

    </header>
  );
}
