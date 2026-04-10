import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { Context } from "../../context/UserContext";
import Logo from "/favicon.ico";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { authenticated, logout } = useContext(Context);

  return (
    <nav className="bg-orange-500 text-white shadow-md sticky top-0 z-50 font-['Quicksand']">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="shrink-0 flex items-center">
            <Link
              to="/"
              className="flex items-center gap-3 text-2xl font-bold tracking-tight group"
            >
              <img
                src={Logo}
                alt="Get A Pet"
                className="w-10 h-10 object-contain transition-transform group-hover:scale-110"
              />
              <span className="leading-none">
                Get A <span className="text-orange-200">Pet</span>
              </span>
            </Link>
          </div>

          <div className="hidden md:block">
            <ul className="ml-10 flex items-center space-x-8 font-medium">
              <li>
                <Link to="/" className="hover:text-orange-200 transition">
                  Adotar
                </Link>
              </li>
              {authenticated ? (
                <>
                  <li>
                    <Link
                      to="/pet/myadoptions"
                      className="hover:text-orange-200 transition"
                    >
                      Minhas Adoções
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/pet/mypets"
                      className="hover:text-orange-200 transition"
                    >
                      Meus Pets
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/user/profile"
                      className="hover:text-orange-200 transition"
                    >
                      Perfil
                    </Link>
                  </li>
                  <li
                    onClick={logout}
                    className="cursor-pointer bg-orange-600 px-4 py-2 rounded-full hover:bg-orange-700 transition font-bold"
                  >
                    Sair
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link
                      to="/login"
                      className="hover:text-orange-200 transition"
                    >
                      Entrar
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/register"
                      className="bg-white text-orange-600 px-4 py-2 rounded-full font-bold hover:bg-orange-100 transition shadow-sm"
                    >
                      Cadastrar
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md hover:text-orange-200 focus:outline-none transition"
            >
              <svg
                className="h-7 w-7"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div
        className={`${
          isOpen ? "block" : "hidden"
        } md:hidden bg-orange-600 border-t border-orange-400 transition-all`}
      >
        <div className="px-4 pt-2 pb-4 space-y-2">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 rounded-md hover:bg-orange-700 transition"
          >
            Adotar
          </Link>
          {authenticated ? (
            <>
              <Link
                to="/pet/myadoptions"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md hover:bg-orange-700 transition"
              >
                Minhas Adoções
              </Link>
              <Link
                to="/pet/mypets"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md hover:bg-orange-700 transition"
              >
                Meus Pets
              </Link>
              <Link
                to="/user/profile"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md hover:bg-orange-700 transition"
              >
                Perfil
              </Link>
              <button
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
                className="w-full text-left block px-3 py-2 font-bold text-orange-200 uppercase tracking-wider"
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md hover:bg-orange-700 transition"
              >
                Entrar
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 font-bold text-orange-100"
              >
                Cadastrar
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
