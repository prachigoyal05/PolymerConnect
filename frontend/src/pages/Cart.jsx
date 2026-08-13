import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, loading, updateItem, removeItem } = useCart();

  const handleQuantityChange = (itemId, currentQuantity, delta) => {
    const next = currentQuantity + delta;
    if (next < 1) return;
    updateItem(itemId, next);
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-24 text-center text-slate-500">
        Loading your quote list...
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-6">
          <ShoppingCart size={28} className="text-blue-900" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Your quote list is empty</h1>
        <p className="text-slate-600 mb-6">
          Add products you're interested in, then submit them as one Request for Quote.
        </p>
        <Link
          to="/products"
          className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-xl font-semibold transition shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 md:py-16">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Your Quote List</h1>
      <p className="text-slate-600 mb-8">
        Review the products and quantities below, then submit a Request for Quote. Our sales
        team will get back to you with pricing.
      </p>

      <div className="space-y-4">
        {cart.items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="flex items-center gap-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm hover:shadow-md transition"
          >
            <img
              src={item.product.image}
              alt={item.product.name}
              className="w-24 h-24 object-cover rounded-xl flex-shrink-0"
            />

            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-slate-900">{item.product.name}</h3>
              <p className="text-sm text-slate-500">{item.product.capacity}</p>

              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
                  className="w-8 h-8 flex items-center justify-center border border-slate-300 rounded-lg hover:bg-slate-100 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
                >
                  <Minus size={14} />
                </button>

                <span className="w-6 text-center font-medium">{item.quantity}</span>

                <button
                  onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
                  className="w-8 h-8 flex items-center justify-center border border-slate-300 rounded-lg hover:bg-slate-100 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
                >
                  <Plus size={14} />
                </button>

                <button
                  onClick={() => removeItem(item.id)}
                  className="ml-4 text-red-600 hover:text-red-700 flex items-center gap-1 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300 rounded"
                >
                  <Trash2 size={14} />
                  Remove
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <Link
          to="/request-quote"
          className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-xl font-semibold transition shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2"
        >
          Submit Request for Quote
        </Link>
      </div>
    </div>
  );
};

export default Cart;
