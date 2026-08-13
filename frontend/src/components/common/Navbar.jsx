import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { ExternalLink, Menu, ShoppingCart, User, X } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import LogoutButton from "../LogoutButton";

const roleLabels = {
  customer: "Customer",
  sales_executive: "Sales Executive",
  admin: "Admin",
};

// Product/category management stays in Django admin (see products/admin.py) —
// this just deep-links there rather than duplicating a CRUD UI in React.
const DJANGO_ADMIN_PRODUCTS_URL = "http://127.0.0.1:8010/admin/products/product/";

const navLinkClass = ({ isActive }) =>
  `relative py-1 transition ${
    isActive ? "text-blue-900 font-semibold" : "text-slate-700 hover:text-blue-900"
  } after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:bg-orange-500 after:transition-all after:duration-300 ${
    isActive ? "after:w-full" : "after:w-0 hover:after:w-full"
  }`;

const Navbar = () => {
  const { itemCount } = useCart();
  const { role } = useAuth();
  const isLoggedIn = Boolean(localStorage.getItem("access"));
  const [mobileOpen, setMobileOpen] = useState(false);

  const isStaff = isLoggedIn && (role === "sales_executive" || role === "admin");
  const isAdmin = isLoggedIn && role === "admin";

  // Staff are using this as an internal work tool — no marketing nav, no cart.
  const navLinks = isStaff
    ? [
        { to: "/dashboard", label: "Dashboard" },
        { to: "/sales/rfqs", label: "RFQ Queue" },
        { to: "/orders", label: "Orders" },
        { to: "/quotations", label: "Quotations" },
        { to: "/activity-log", label: "Activity" },
      ]
    : [
        { to: "/", label: "Home" },
        { to: "/about", label: "About Us" },
        { to: "/products", label: "Products" },
        { to: "/contact", label: "Contact Us" },
        ...(isLoggedIn ? [{ to: "/dashboard", label: "Dashboard" }] : []),
        ...(isLoggedIn ? [{ to: "/my-rfqs", label: "My RFQs" }] : []),
        ...(isLoggedIn ? [{ to: "/orders", label: "Orders" }] : []),
      ];

  const logoTarget = isStaff ? "/dashboard" : "/";

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}

        <Link to={logoTarget} className="flex items-center gap-3">

          <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-blue-900 flex items-center justify-center text-white text-2xl shrink-0">
            🛢️
          </div>

          <div>
            <h1 className="font-heading text-xl lg:text-2xl font-semibold tracking-wide text-slate-900">
              GOYAL POLYMER
            </h1>

            <p className="hidden sm:block text-sm text-slate-500 tracking-wide">
              {isStaff ? "Staff Portal" : "Water Storage Solutions"}
            </p>
          </div>

        </Link>

        {/* Navigation (desktop) */}

        <ul className="hidden lg:flex items-center gap-7 font-medium text-slate-700">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} className={navLinkClass}>
                {link.label}
              </NavLink>
            </li>
          ))}
          {isAdmin && (
            <li>
              <a
                href={DJANGO_ADMIN_PRODUCTS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-slate-700 hover:text-blue-900 transition"
              >
                Manage Products
                <ExternalLink size={14} />
              </a>
            </li>
          )}
        </ul>

        {/* CTA (desktop) */}

        <div className="hidden lg:flex items-center gap-5">

          {!isStaff && (
            <Link to="/cart" className="relative text-slate-700 hover:text-blue-900 transition">
              <ShoppingCart size={24} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          )}

          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              {role && role !== "customer" && (
                <span className="text-xs font-semibold uppercase tracking-wide text-blue-900 bg-blue-50 px-2 py-1 rounded">
                  {roleLabels[role]}
                </span>
              )}
              <Link to="/profile" className="text-slate-700 hover:text-blue-900 transition">
                <User size={24} />
              </Link>
              <LogoutButton />
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2"
            >
              Login
            </Link>
          )}

        </div>

        {/* Mobile toggle */}

        <div className="flex items-center gap-4 lg:hidden">
          {!isStaff && (
            <Link to="/cart" className="relative text-slate-700">
              <ShoppingCart size={22} />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
          )}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 rounded"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

      </div>

      {/* Mobile panel */}

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-6 py-6 space-y-5">
          <ul className="flex flex-col gap-4 font-medium text-slate-700">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    isActive ? "text-blue-900 font-semibold" : "hover:text-blue-900 transition"
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            {isAdmin && (
              <li>
                <a
                  href={DJANGO_ADMIN_PRODUCTS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-blue-900 transition"
                >
                  Manage Products
                  <ExternalLink size={14} />
                </a>
              </li>
            )}
          </ul>

          {isLoggedIn ? (
            <div className="flex items-center gap-4 pt-2 border-t border-slate-100">
              {role && role !== "customer" && (
                <span className="text-xs font-semibold uppercase tracking-wide text-blue-900 bg-blue-50 px-2 py-1 rounded">
                  {roleLabels[role]}
                </span>
              )}
              <Link
                to="/profile"
                onClick={() => setMobileOpen(false)}
                className="text-slate-700 hover:text-blue-900 transition"
              >
                <User size={22} />
              </Link>
              <LogoutButton />
            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="block text-center bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition shadow-md"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
