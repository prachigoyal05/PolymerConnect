import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Droplet, FileText, Palette, Tag, Weight, X } from "lucide-react";

const ProductDetailsModal = ({ product, onClose, onAddToQuote, adding }) => {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!product) return null;

  const specs = [
    { icon: Droplet, label: "Capacity", value: product.capacity },
    { icon: Weight, label: "Weight", value: product.weight },
    { icon: Tag, label: "Brand", value: product.brand },
    { icon: Palette, label: "Colour", value: product.color },
  ].filter((spec) => spec.value);

  return createPortal(
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Close"
        className="fixed top-6 right-6 z-[60] text-white/80 hover:text-white bg-black/30 hover:bg-black/50 rounded-full p-1.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
      >
        <X size={24} />
      </button>

      <div
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto grid md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <img src={product.image} alt={product.name} className="w-full h-64 md:h-full object-cover" />

        <div className="p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-900/70">
            {product.category?.name}
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">{product.name}</h2>

          {specs.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3">
              {specs.map((spec) => (
                <div key={spec.label} className="flex items-center gap-2 min-w-0">
                  <spec.icon size={16} className="text-blue-900/50 shrink-0" />
                  <span className="text-sm text-slate-600 truncate">{spec.value}</span>
                </div>
              ))}
            </div>
          )}

          {product.description && (
            <p className="mt-6 text-slate-600 leading-7">{product.description}</p>
          )}

          <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Price on Request
          </p>

          <button
            onClick={onAddToQuote}
            disabled={adding}
            className="w-full mt-3 bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600 transition disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2"
          >
            {adding ? "Adding..." : "Add to Quote List"}
          </button>

          {product.brochure && (
            <a
              href={product.brochure}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mt-3 flex items-center justify-center gap-2 border border-blue-900 text-blue-900 py-3 rounded-xl hover:bg-blue-900 hover:text-white transition"
            >
              <FileText size={18} />
              Download Brochure
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ProductDetailsModal;
