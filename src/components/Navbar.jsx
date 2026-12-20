import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logoImage from '../assests/logo.png';

const linkClass = ({ isActive }) =>
  `inline-flex items-center min-h-11 px-1 ${
    isActive ? 'text-red-400' : 'hover:text-red-300 transition hover:cursor-pointer'
  }`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="w-[min(94vw,1200px)] mx-auto my-4 sm:my-9 rounded-3xl sm:rounded-4xl sticky top-3 sm:top-5 z-50
    bg-white/90 backdrop-blur-2xl backdrop-saturate-150
    border border-white/20
    shadow-[0_0_20px_rgba(0,0,0,0.1)]
    border-t-0 transition-all duration-300"
    >
      <div className="py-2 px-2 sm:px-4 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 min-h-14">
        <Link to="/" className="flex items-center ml-1 sm:ml-4 shrink-0 min-h-11 min-w-11" aria-label="Recipe Vault home">
          <img src={logoImage} alt="Recipe Vault logo" width="40" height="40" className="h-9 sm:h-10 w-auto rounded-3xl" />
        </Link>

        <Link
          to="/"
          className="min-w-0 text-lg sm:text-3xl md:text-4xl text-center text-gray-800 font-bold truncate px-1"
          style={{ fontFamily: `'Pacifico', cursive` }}
        >
          Recipe Vault
        </Link>

        <nav
          className="hidden md:flex items-center gap-3 lg:gap-6 text-gray-700 font-medium text-sm lg:text-base mr-2 lg:mr-6"
          aria-label="Main"
        >
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/recipes" className={linkClass}>
            Recipes
          </NavLink>
          <NavLink to="/create" className={linkClass}>
            Create
          </NavLink>
          <NavLink to="/favorites" className={linkClass}>
            Favorites
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
        </nav>

        <div className="flex items-center md:hidden">
          <button
            type="button"
            className="p-2.5 rounded-xl text-gray-800 hover:bg-black/5 min-h-11 min-w-11 flex items-center justify-center"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="w-6 h-6" strokeWidth={2} /> : <Menu className="w-6 h-6" strokeWidth={2} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="md:hidden border-t border-white/30 px-4 py-3 flex flex-col gap-0.5 bg-white/95 rounded-b-3xl text-gray-800 font-medium"
          aria-label="Mobile"
        >
          <NavLink to="/" className={linkClass} onClick={close} end>
            Home
          </NavLink>
          <NavLink to="/recipes" className={linkClass} onClick={close}>
            Recipes
          </NavLink>
          <NavLink to="/create" className={linkClass} onClick={close}>
            Create
          </NavLink>
          <NavLink to="/favorites" className={linkClass} onClick={close}>
            Favorites
          </NavLink>
          <NavLink to="/about" className={linkClass} onClick={close}>
            About
          </NavLink>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
