import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  acceptQuotation,
  createQuotation,
  downloadQuotationPdf,
  getQuotationsForRfq,
  rejectQuotation,
  sendQuotation,
} from "../../services/quotationService";

const QUOTABLE_STATUSES = ["In Review", "Negotiation"];

const QuotationPanel = ({ rfq, isStaff, onRfqChange }) => {
  const [quotations, setQuotations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [validUntil, setValidUntil] = useState("");
  const [terms, setTerms] = useState("");
  const [prices, setPrices] = useState({});
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    getQuotationsForRfq(rfq.id)
      .then(setQuotations)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch quotations for this RFQ on mount
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rfq.id]);

  const hasDraft = quotations.some((q) => q.status === "DRAFT");

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    const items = rfq.items.map((item) => ({
      product_id: item.product.id,
      quantity: item.quantity,
      unit_price: prices[item.id] || "0",
    }));
    try {
      await createQuotation(rfq.id, {
        valid_until: validUntil || null,
        terms_and_conditions: terms,
        items,
      });
      setShowForm(false);
      setValidUntil("");
      setTerms("");
      setPrices({});
      load();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not create quotation.");
    }
  };

  const handleSend = async (id) => {
    setError("");
    try {
      await sendQuotation(id);
      load();
      onRfqChange?.();
    } catch (err) {
      setError(err.response?.data?.detail || "Could not send quotation.");
    }
  };

  const handleAccept = async (id) => {
    await acceptQuotation(id);
    load();
    onRfqChange?.();
  };

  const handleReject = async (id) => {
    await rejectQuotation(id);
    load();
    onRfqChange?.();
  };

  if (loading) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.08 }}
      className="bg-white border border-slate-200 rounded-2xl p-6 mb-6 shadow-sm"
    >
      <h2 className="font-semibold text-slate-900 mb-3">Quotations</h2>

      {quotations.length === 0 && <p className="text-slate-500 text-sm mb-4">No quotations yet.</p>}

      <ul className="space-y-3 mb-4">
        {quotations.map((q) => (
          <li key={q.id} className="border border-slate-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-slate-900">
                Quotation v{q.version} — {q.status}
              </span>
              <span className="font-semibold text-blue-900">Rs. {q.total_amount}</span>
            </div>
            {q.valid_until && (
              <p className="text-xs text-slate-500 mb-2">Valid until {q.valid_until}</p>
            )}

            <div className="flex gap-3 flex-wrap">
              {q.status === "DRAFT" && isStaff && (
                <button
                  onClick={() => handleSend(q.id)}
                  className="text-sm bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2"
                >
                  Send to Customer
                </button>
              )}
              {q.status !== "DRAFT" && (
                <button
                  onClick={() => downloadQuotationPdf(q.id)}
                  className="text-sm border border-blue-900 text-blue-900 px-4 py-2 rounded-lg font-medium hover:bg-blue-50 transition"
                >
                  Download PDF
                </button>
              )}
              {q.status === "SENT" && !isStaff && (
                <>
                  <button
                    onClick={() => handleAccept(q.id)}
                    className="text-sm bg-green-700 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-800 transition"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleReject(q.id)}
                    className="text-sm bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition"
                  >
                    Reject
                  </button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>

      {isStaff && !hasDraft && QUOTABLE_STATUSES.includes(rfq.status) && (
        <>
          {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="text-sm text-blue-900 font-semibold hover:text-orange-600 transition"
            >
              + Prepare a Quotation
            </button>
          ) : (
            <form onSubmit={handleCreate} className="space-y-3 mt-3">
              {rfq.items.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <span className="flex-1 text-sm">
                    {item.product.name} (Qty: {item.quantity})
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="Unit price"
                    value={prices[item.id] || ""}
                    onChange={(e) => setPrices({ ...prices, [item.id]: e.target.value })}
                    required
                    className="w-32 border border-slate-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
                  />
                </div>
              ))}
              <input
                type="date"
                value={validUntil}
                onChange={(e) => setValidUntil(e.target.value)}
                className="w-full border border-slate-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
              />
              <textarea
                placeholder="Terms & conditions"
                value={terms}
                onChange={(e) => setTerms(e.target.value)}
                rows={2}
                className="w-full border border-slate-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition"
              />
              {error && <p className="text-red-600 text-sm">{error}</p>}
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-sm text-slate-500 hover:text-slate-700 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </>
      )}
    </motion.div>
  );
};

export default QuotationPanel;
