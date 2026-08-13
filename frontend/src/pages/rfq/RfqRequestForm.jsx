import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "../../context/CartContext";
import { submitRfq } from "../../services/rfqService";

const INPUT_CLASSES =
  "w-full border border-slate-300 rounded-xl p-3.5 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition";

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
        <Link to="/products" className="text-blue-900 font-semibold hover:text-orange-600 transition">
          Browse products to add items
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12 md:py-16">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Request for Quote</h1>
      <p className="text-slate-600 mb-8">
        Tell us a bit about your requirement. Our sales team will review and get back to you
        with pricing.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-slate-50 border border-slate-200 rounded-2xl p-5 mb-8"
      >
        <h2 className="font-semibold text-slate-900 mb-3">Items in this request</h2>
        <ul className="space-y-2 text-sm text-slate-700">
          {cart.items.map((item) => (
            <li key={item.id} className="flex justify-between">
              <span>{item.product.name}</span>
              <span className="font-medium">Qty: {item.quantity}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        onSubmit={handleSubmit}
        className="space-y-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
      >
        <input
          type="text"
          name="company_name"
          placeholder="Company Name"
          value={formData.company_name}
          onChange={handleChange}
          className={INPUT_CLASSES}
        />

        <input
          type="text"
          name="contact_phone"
          placeholder="Contact Phone"
          value={formData.contact_phone}
          onChange={handleChange}
          className={INPUT_CLASSES}
        />

        <input
          type="text"
          name="delivery_location"
          placeholder="Delivery Location *"
          value={formData.delivery_location}
          onChange={handleChange}
          required
          className={INPUT_CLASSES}
        />

        <textarea
          name="additional_requirements"
          placeholder="Additional Requirements (customization, timeline, etc.)"
          value={formData.additional_requirements}
          onChange={handleChange}
          rows={4}
          className={INPUT_CLASSES}
        />

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3.5 rounded-xl font-semibold transition shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Submit Request for Quote"}
        </button>
      </motion.form>
    </div>
  );
};

export default RfqRequestForm;
