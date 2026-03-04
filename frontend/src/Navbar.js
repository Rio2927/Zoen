// import React from 'react'
// import { Link, useNavigate } from 'react-router-dom'


// const Navbar = () => {

//   const token = localStorage.getItem("token");
//   const navigate = useNavigate();

//   function logout() {
//     localStorage.clear();
//     sessionStorage.clear();
//     console.log("Storages cleared");
//     navigate("/");  
//   }

//   return (
//     <div className='w-full h-20 bg-slate-800 text-white flex justify-between p-10'>
//       <h3>Zoen</h3>
//       <ul className='flex gap-8 justify-between'>
//         <li className = 'cursor-pointer hover:text-blue-500'><Link to = "/">Home</Link></li> 
//         <li className = 'cursor-pointer hover:text-blue-500'><Link to = "/admin">Admin</Link></li>
//         <li className = 'cursor-pointer hover:text-blue-500'><Link to = "/about">About</Link></li>
//         <li className = 'cursor-pointer hover:text-blue-500'><Link to = "/contact">Contact</Link></li>
//         <li className = 'cursor-pointer hover:text-blue-500'><Link to = "/cart">Cart</Link></li>
//         <li className = 'cursor-pointer hover:text-blue-500'><Link to = "/createaccount">Sign Up</Link></li>

//         {token ? (
//           <li className = 'cursor-pointer hover:text-blue-500' onClick={logout}>Logout</li>
//         ) : (
//           <li className = 'cursor-pointer hover:text-blue-500'><Link to = "/login">Login</Link></li>
//         )}
        
//       </ul>
      
//     </div>
//   )
// }

// export default Navbar
import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false); // State to toggle menu

  function logout() {
    localStorage.clear();
    sessionStorage.clear();
    console.log("Storages cleared");
    navigate("/");
  }

  return (
    <nav className="w-full bg-slate-900/95 text-white backdrop-blur border-b border-slate-800 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-3 sm:px-6 py-3 sm:py-4">
        {/* Logo */}
        <Link to="/" className="text-xl sm:text-2xl font-semibold tracking-tight">
          Zoen
        </Link>

        {/* Hamburger Button (hidden on md+) */}
        <button
          className="md:hidden text-xl sm:text-2xl focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Desktop Navbar (hidden on small screens) */}
        <ul className="hidden md:flex items-center gap-6 text-sm">
          {[
            { to: "/", label: "Home" },
            { to: "/products", label: "Products" },
            { to: "/admin", label: "Admin" },
            { to: "/about", label: "About" },
            { to: "/contact", label: "Contact" },
            { to: "/cart", label: "Cart" },
            { to: "/profile", label: "Profile" }
          ].map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `transition ${isActive ? "text-white" : "text-slate-300 hover:text-white"}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li>
            <Link
              to="/createaccount"
              className="px-3 sm:px-4 py-2 rounded-full bg-white text-slate-900 hover:bg-slate-200 transition text-xs sm:text-sm"
            >
              Sign Up
            </Link>
          </li>
          {token ? (
            <li
              className="cursor-pointer px-3 sm:px-4 py-2 rounded-full border border-slate-700 hover:bg-slate-800 transition text-xs sm:text-sm"
              onClick={logout}
            >
              Logout
            </li>
          ) : (
            <li>
              <Link
                to="/login"
                className="px-3 sm:px-4 py-2 rounded-full border border-slate-700 hover:bg-slate-800 transition text-xs sm:text-sm"
              >
                Login
              </Link>
            </li>
          )}
        </ul>
      </div>

      {/* Mobile Menu (visible when menuOpen is true) */}
      {menuOpen && (
        <ul className="md:hidden flex flex-col items-center bg-slate-900 py-3 space-y-3 text-xs sm:text-sm">
          {[
            { to: "/", label: "Home" },
            { to: "/products", label: "Products" },
            { to: "/admin", label: "Admin" },
            { to: "/about", label: "About" },
            { to: "/contact", label: "Contact" },
            { to: "/cart", label: "Cart" },
            { to: "/profile", label: "Profile" }
          ].map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `${isActive ? "text-white" : "text-slate-300 hover:text-white"}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
          <li>
            <Link
              to="/createaccount"
              onClick={() => setMenuOpen(false)}
              className="px-3 sm:px-4 py-2 rounded-full bg-white text-slate-900 text-xs sm:text-sm"
            >
              Sign Up
            </Link>
          </li>
          {token ? (
            <li
              className="cursor-pointer px-3 sm:px-4 py-2 rounded-full border border-slate-700 text-xs sm:text-sm"
              onClick={() => { logout(); setMenuOpen(false); }}
            >
              Logout
            </li>
          ) : (
            <li>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="px-3 sm:px-4 py-2 rounded-full border border-slate-700 text-xs sm:text-sm"
              >
                Login
              </Link>
            </li>
          )}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
