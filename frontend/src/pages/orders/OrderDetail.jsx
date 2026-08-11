import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getOrderDetail,
  updateOrderPaymentStatus,
  updateOrderStatus,
} from "../../services/orderService";
import RfqStatusBadge from "../../components/rfq/RfqStatusBadge";
import { useAuth } from "../../context/AuthContext";

const NEXT_STATUSES = {
  CONFIRMED: ["IN_PRODUCTION", "CANCELLED"],
  IN_PRODUCTION: ["DISPATCHED", "CANCELLED"],
  DISPATCHED: ["DELIVERED"],
  DELIVERED: [],
  CANCELLED: [],
};

const PAYMENT_CHOICES = ["PENDING", "ADVANCE_RECEIVED", "FULL_RECEIVED"];

const OrderDetail = () => {
  const { id } = useParams();
  const { profile } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusChoice, setStatusChoice] = useState("");
  const [error, setError] = useState("");

  const isStaff = profile?.role === "sales_executive" || profile?.role === "admin";

  const load = () => {
    setLoading(true);
    getOrderDetail(id)
      .then(setOrder)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch order detail when id changes
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleStatusChange = async (e) => {
    e.preventDefault();
    if (!statusChoice) return;
    setError("");
    try {
      const updated = await updateOrderStatus(id, statusChoice);
      setOrder(updated);
      setStatusChoice("");
    } catch (err) {
      setError(err.response?.data?.detail || "Could not update status.");
    }
  };

  const handlePaymentChange = async (e) => {
    const updated = await updateOrderPaymentStatus(id, e.target.value);
    setOrder(updated);
  };

  if (loading || !order) {
    return <div className="max-w-3xl mx-auto px-6 py-16">Loading...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-900">{order.order_number}</h1>
        <RfqStatusBadge status={order.status} />
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-6">
        <dl className="grid grid-cols-2 gap-y-2 text-sm">
          <dt className="text-slate-500">Customer</dt>
          <dd>{order.customer}</dd>
          <dt className="text-slate-500">Delivery Location</dt>
          <dd>{order.delivery_location}</dd>
          <dt className="text-slate-500">Quotation Total</dt>
          <dd>Rs. {order.quotation_total}</dd>
          {order.tracking_info && (
            <>
              <dt className="text-slate-500">Tracking</dt>
              <dd>{order.tracking_info}</dd>
            </>
          )}
          {isStaff && (
            <>
              <dt className="text-slate-500">Payment Status (Internal)</dt>
              <dd>
                <select
                  value={order.payment_status}
                  onChange={handlePaymentChange}
                  className="border border-gray-300 rounded-lg p-1 text-sm"
                >
                  {PAYMENT_CHOICES.map((c) => (
                    <option key={c} value={c}>
                      {c.replace("_", " ")}
                    </option>
                  ))}
                </select>
              </dd>
            </>
          )}
        </dl>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-6">
        <h2 className="font-semibold text-slate-900 mb-3">Status History</h2>
        <ul className="space-y-2 text-sm">
          {order.status_history.map((h) => (
            <li key={h.id} className="text-slate-600">
              <span className="font-medium text-slate-900">{h.new_status}</span>
              {h.old_status && <span> (from {h.old_status})</span>} by {h.changed_by} —{" "}
              {new Date(h.created_at).toLocaleString()}
            </li>
          ))}
        </ul>
      </div>

      {isStaff && NEXT_STATUSES[order.status]?.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6">
          <h2 className="font-semibold text-slate-900 mb-3">Update Status</h2>
          <form onSubmit={handleStatusChange} className="flex gap-3">
            <select
              value={statusChoice}
              onChange={(e) => setStatusChoice(e.target.value)}
              className="flex-1 border border-gray-300 rounded-xl p-3"
            >
              <option value="">Select next status</option>
              {NEXT_STATUSES[order.status].map((s) => (
                <option key={s} value={s}>
                  {s.replace("_", " ")}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="bg-blue-900 text-white px-6 py-2 rounded-xl hover:bg-blue-800 transition"
            >
              Update
            </button>
          </form>
          {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
        </div>
      )}
    </div>
  );
};

export default OrderDetail;
