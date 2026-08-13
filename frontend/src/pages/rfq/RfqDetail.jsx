import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getRfqDetail, updateRfqStatus, addRfqNote, assignRfq } from "../../services/rfqService";
import RfqStatusBadge from "../../components/rfq/RfqStatusBadge";
import QuotationPanel from "../../components/rfq/QuotationPanel";
import { useAuth } from "../../context/AuthContext";

const NEXT_STATUSES = {
  New: ["In Review", "Rejected"],
  "In Review": ["Quotation Sent", "Rejected"],
  "Quotation Sent": ["Negotiation", "Accepted", "Rejected"],
  Negotiation: ["Quotation Sent", "Accepted", "Rejected"],
  Accepted: ["Closed"],
  Rejected: ["Closed"],
  Closed: [],
};

const SECTION_CLASSES = "bg-white border border-slate-200 rounded-2xl p-6 mb-6 shadow-sm";
const INPUT_CLASSES =
  "w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition";

const RfqDetail = () => {
  const { id } = useParams();
  const { profile } = useAuth();
  const [rfq, setRfq] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusChoice, setStatusChoice] = useState("");
  const [statusNote, setStatusNote] = useState("");
  const [newNote, setNewNote] = useState("");
  const [error, setError] = useState("");

  const isStaff = profile?.role === "sales_executive" || profile?.role === "admin";

  const load = () => {
    setLoading(true);
    getRfqDetail(id)
      .then(setRfq)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch RFQ detail from server when id changes
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleStatusChange = async (e) => {
    e.preventDefault();
    if (!statusChoice) return;
    setError("");
    try {
      const updated = await updateRfqStatus(id, statusChoice, statusNote);
      setRfq(updated);
      setStatusChoice("");
      setStatusNote("");
    } catch (err) {
      setError(err.response?.data?.detail || "Could not update status.");
    }
  };

  const handleAssignToMe = async () => {
    await assignRfq(id, profile.id);
    load();
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    await addRfqNote(id, { note: newNote });
    setNewNote("");
    load();
  };

  if (loading || !rfq) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center text-slate-500">Loading...</div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12 md:py-16">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-900">RFQ #{rfq.id}</h1>
        <RfqStatusBadge status={rfq.status} />
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className={SECTION_CLASSES}>
        <h2 className="font-semibold text-slate-900 mb-3">Details</h2>
        <dl className="grid grid-cols-2 gap-y-2 text-sm">
          <dt className="text-slate-500">Company</dt>
          <dd>{rfq.company_name || "—"}</dd>
          <dt className="text-slate-500">Phone</dt>
          <dd>{rfq.contact_phone || "—"}</dd>
          <dt className="text-slate-500">Delivery Location</dt>
          <dd>{rfq.delivery_location}</dd>
          <dt className="text-slate-500">Requirements</dt>
          <dd>{rfq.additional_requirements || "—"}</dd>
          {isStaff && (
            <>
              <dt className="text-slate-500">Assigned To</dt>
              <dd>
                {rfq.assigned_to || (
                  <button onClick={handleAssignToMe} className="text-blue-900 font-medium hover:text-orange-600 transition">
                    Assign to me
                  </button>
                )}
              </dd>
            </>
          )}
        </dl>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.05 }} className={SECTION_CLASSES}>
        <h2 className="font-semibold text-slate-900 mb-3">Items</h2>
        <ul className="space-y-2 text-sm">
          {rfq.items.map((item) => (
            <li key={item.id} className="flex justify-between">
              <span>{item.product.name}</span>
              <span className="font-medium">Qty: {item.quantity}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      <QuotationPanel rfq={rfq} isStaff={isStaff} onRfqChange={load} />

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.1 }} className={SECTION_CLASSES}>
        <h2 className="font-semibold text-slate-900 mb-3">Status History</h2>
        <ul className="space-y-2 text-sm">
          {rfq.status_history.map((h) => (
            <li key={h.id} className="text-slate-600">
              <span className="font-medium text-slate-900">{h.new_status}</span>
              {h.old_status && <span> (from {h.old_status})</span>} by {h.changed_by} —{" "}
              {new Date(h.created_at).toLocaleString()}
              {h.note && <div className="text-slate-500 italic">"{h.note}"</div>}
            </li>
          ))}
        </ul>
      </motion.div>

      {isStaff && (
        <>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.15 }} className={SECTION_CLASSES}>
            <h2 className="font-semibold text-slate-900 mb-3">Change Status</h2>
            {NEXT_STATUSES[rfq.status]?.length > 0 ? (
              <form onSubmit={handleStatusChange} className="space-y-3">
                <select
                  value={statusChoice}
                  onChange={(e) => setStatusChoice(e.target.value)}
                  className={INPUT_CLASSES}
                >
                  <option value="">Select next status</option>
                  {NEXT_STATUSES[rfq.status].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <textarea
                  placeholder="Note (optional)"
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  className={INPUT_CLASSES}
                  rows={2}
                />
                {error && <p className="text-red-600 text-sm">{error}</p>}
                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl font-semibold transition shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2"
                >
                  Update Status
                </button>
              </form>
            ) : (
              <p className="text-slate-500 text-sm">This RFQ is closed — no further transitions.</p>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.2 }} className={SECTION_CLASSES + " mb-0"}>
            <h2 className="font-semibold text-slate-900 mb-3">Internal Notes</h2>
            <ul className="space-y-3 mb-4">
              {rfq.notes.map((n) => (
                <li key={n.id} className="text-sm border-b border-slate-100 pb-2">
                  <p>{n.note}</p>
                  <p className="text-xs text-slate-500">
                    {n.author} — {new Date(n.created_at).toLocaleString()}
                    {n.is_follow_up && n.follow_up_date && (
                      <span> · Follow up on {n.follow_up_date}</span>
                    )}
                  </p>
                </li>
              ))}
            </ul>
            <form onSubmit={handleAddNote} className="flex gap-2">
              <input
                type="text"
                placeholder="Add an internal note..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                className={INPUT_CLASSES}
              />
              <button
                type="submit"
                className="bg-blue-900 hover:bg-blue-800 text-white px-5 rounded-xl font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2"
              >
                Add
              </button>
            </form>
          </motion.div>
        </>
      )}
    </div>
  );
};

export default RfqDetail;
