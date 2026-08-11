import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Footer = () => {
  const { role } = useAuth();
  const isStaff = role === "sales_executive" || role === "admin";

  if (isStaff) {
    return (
      <footer className="bg-blue-950 text-white mt-20">
        <div className="py-5 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} Goyal Polymer — Staff Portal
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-blue-950 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Company Information */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-xl">
              🛢️
            </div>
            <h2 className="font-heading text-xl font-semibold tracking-wide">Goyal Polymer</h2>
          </div>

          <p className="mt-4 text-slate-300 leading-relaxed">
            Manufacturing premium quality water storage tanks,
            lids and tank stands with durability and reliability
            for over 25 years.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="font-heading text-lg font-semibold mb-5">
            Quick Links
          </h2>

          <ul className="space-y-3 text-slate-300">
            <li>
              <Link to="/" className="hover:text-orange-400 transition">Home</Link>
            </li>

            <li>
              <Link to="/about" className="hover:text-orange-400 transition">About Us</Link>
            </li>

            <li>
              <Link to="/products" className="hover:text-orange-400 transition">Products</Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-orange-400 transition">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Products */}
        <div>
          <h2 className="font-heading text-lg font-semibold mb-5">
            Products
          </h2>

          <ul className="space-y-3 text-slate-300">
            <li>
              <Link to="/products?category=tank" className="hover:text-orange-400 transition">
                Water Tanks
              </Link>
            </li>
            <li>
              <Link to="/products?category=lid" className="hover:text-orange-400 transition">
                Tank Lids
              </Link>
            </li>
            <li>
              <Link to="/products?category=stand" className="hover:text-orange-400 transition">
                Tank Stands
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="font-heading text-lg font-semibold mb-5">
            Contact Us
          </h2>

          <ul className="space-y-3 text-slate-300">
            <li className="flex items-start gap-3">
              <Phone size={18} className="text-orange-400 shrink-0 mt-0.5" />
              <span>+91 9218634276</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={18} className="text-orange-400 shrink-0 mt-0.5" />
              <span>poojagoyal9877@gmail.com</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-orange-400 shrink-0 mt-0.5" />
              <span>Sector 6, Near Apple Market, Parwanoo, Himachal Pradesh</span>
            </li>
          </ul>
        </div>

      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} Goyal Polymer. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
