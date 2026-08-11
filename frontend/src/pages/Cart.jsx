import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, loading, updateItem, removeItem } = useCart();

  const handleQuantityChange = (itemId, currentQuantity, delta) => {
    const next = currentQuantity + delta;
    if (next < 1) return;
    updateItem(itemId, next);
  };

  if (loading) {
    return <div className="max-w-5xl mx-auto px-6 py-16">Loading your quote list...</div>;
  }

  if (cart.items.length === 0) {
    return (
      <div className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Your quote list is empty</h1>
        <p className="text-slate-600 mb-6">
          Add products you're interested in, then submit them as one Request for Quote.
        </p>
        <Link
          to="/products"
          className="inline-block mt-4 bg-blue-900 text-white px-6 py-3 rounded-xl hover:bg-blue-800 transition"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Your Quote List</h1>
      <p className="text-slate-600 mb-8">
        Review the products and quantities below, then submit a Request for Quote. Our sales
        team will get back to you with pricing.
      </p>

      <div className="space-y-4">
        {cart.items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 bg-white border border-slate-200 rounded-2xl p-4"
          >
            <img
              src={item.product.image}
              alt={item.product.name}
              className="w-24 h-24 object-cover rounded-xl"
            />

            <div className="flex-1">
              <h3 className="font-semibold text-slate-900">{item.product.name}</h3>
              <p className="text-sm text-slate-500">{item.product.capacity}</p>

              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={() => handleQuantityChange(item.id, item.quantity, -1)}
                  className="w-8 h-8 flex items-center justify-center border border-slate-300 rounded-lg hover:bg-slate-100"
                >
                  <Minus size={14} />
                </button>

                <span className="w-6 text-center font-medium">{item.quantity}</span>

                <button
                  onClick={() => handleQuantityChange(item.id, item.quantity, 1)}
                  className="w-8 h-8 flex items-center justify-center border border-slate-300 rounded-lg hover:bg-slate-100"
                >
                  <Plus size={14} />
                </button>

                <button
                  onClick={() => removeItem(item.id)}
                  className="ml-4 text-red-600 hover:text-red-700 flex items-center gap-1 text-sm"
                >
                  <Trash2 size={14} />
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <Link
          to="/request-quote"
          className="bg-blue-900 text-white px-8 py-3 rounded-xl hover:bg-blue-800 transition font-medium"
        >
          Submit Request for Quote
        </Link>
      </div>
    </div>
  );
};

export default Cart;
