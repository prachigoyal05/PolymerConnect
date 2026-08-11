import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { submitRfq } from "../../services/rfqService";

const RfqRequestForm = () => {
  const { cart, refreshCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    company_name: "",
    contact_phone: "",
    delivery_location: "",
    additional_requirements: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const rfq = await submitRfq(formData);
      await refreshCart();
      navigate(`/my-rfqs/${rfq.id}`);
    } catch (err) {
      setError(err.response?.data?.detail || "Could not submit your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (cart.items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Your quote list is empty</h1>
        <Link to="/products" className="text-blue-900 font-medium hover:underline">
          Browse products to add items
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Request for Quote</h1>
      <p className="text-slate-600 mb-8">
        Tell us a bit about your requirement. Our sales team will review and get back to you
        with pricing.
      </p>

      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 mb-8">
        <h2 className="font-semibold text-slate-900 mb-3">Items in this request</h2>
        <ul className="space-y-2 text-sm text-slate-700">
          {cart.items.map((item) => (
            <li key={item.id} className="flex justify-between">
              <span>{item.product.name}</span>
              <span className="font-medium">Qty: {item.quantity}</span>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="company_name"
          placeholder="Company Name"
          value={formData.company_name}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
        />

        <input
          type="text"
          name="contact_phone"
          placeholder="Contact Phone"
          value={formData.contact_phone}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
        />

        <input
          type="text"
          name="delivery_location"
          placeholder="Delivery Location *"
          value={formData.delivery_location}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
        />

        <textarea
          name="additional_requirements"
          placeholder="Additional Requirements (customization, timeline, etc.)"
          value={formData.additional_requirements}
          onChange={handleChange}
          rows={4}
          className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-900"
        />

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-blue-900 text-white py-3 rounded-xl hover:bg-blue-800 transition font-medium disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Submit Request for Quote"}
        </button>
      </form>
    </div>
  );
};

export default RfqRequestForm;
