import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Droplet, Eye, ListPlus, Palette, Tag, Weight } from "lucide-react";
import { useCart } from "../../context/CartContext";
import ProductDetailsModal from "./ProductDetailsModal";

const ProductCard = ({ product }) => {
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const handleAddToCart = async () => {
    if (!localStorage.getItem("access")) {
      navigate("/login");
      return;
    }
    setAdding(true);
    try {
      await addItem(product.id, 1);
    } finally {
      setAdding(false);
    }
  };

  const specs = [
    { icon: Droplet, label: "Capacity", value: product.capacity },
    { icon: Weight, label: "Weight", value: product.weight },
    { icon: Tag, label: "Brand", value: product.brand },
    { icon: Palette, label: "Colour", value: product.color },
  ].filter((spec) => spec.value);

  return (
    <div className="group h-full bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">

      {/* Product Image */}

      <div className="relative overflow-hidden bg-slate-100">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {product.is_available && (
          <span className="absolute top-3 left-3 flex items-center gap-1.5 bg-white/95 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm">
            <CheckCircle2 size={14} />
            In Stock
          </span>
        )}

      </div>

      {/* Product Details */}

      <div className="p-6 flex flex-col flex-1">

        <p className="text-xs font-semibold uppercase tracking-widest text-blue-900/70">
          {product.category?.name}
        </p>

        <h3 className="mt-1.5 text-xl font-bold text-slate-900 leading-snug">
          {product.name}
        </h3>

        {/* Specifications */}

        {specs.length > 0 && (
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
            {specs.map((spec) => (
              <div key={spec.label} className="flex items-center gap-2 min-w-0">
                <spec.icon size={15} className="text-blue-900/50 shrink-0" />
                <span className="text-sm text-slate-600 truncate">{spec.value}</span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto">

          <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Price on Request
          </p>

          {/* Buttons */}

          <div className="flex gap-3 mt-4 pt-4 border-t border-slate-100">

            <button
              onClick={handleAddToCart}
              disabled={adding}
              className="flex-1 flex items-center justify-center gap-2 bg-orange-500 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-orange-600 transition disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2"
            >
              <ListPlus size={16} />
              {adding ? "Adding..." : "Add to Quote"}
            </button>

            <button
              onClick={() => setShowDetails(true)}
              aria-label="View product details"
              title="View details"
              className="flex items-center justify-center gap-2 border border-slate-300 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-semibold hover:border-blue-900 hover:text-blue-900 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200 focus-visible:ring-offset-2"
            >
              <Eye size={16} />
            </button>

          </div>

        </div>

      </div>

      {showDetails && (
        <ProductDetailsModal
          product={product}
          adding={adding}
          onClose={() => setShowDetails(false)}
          onAddToQuote={handleAddToCart}
        />
      )}

    </div>
  );
};

export default ProductCard;
