import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ClipboardList,
  FileText,
  Package,
  TrendingUp,
  Users,
} from "lucide-react";
import { getDashboard } from "../../services/dashboardService";
import StatTile from "../../components/dashboard/StatTile";
import BarRow from "../../components/dashboard/BarRow";
import { ORDER_STATUS_COLORS, RFQ_STATUS_COLORS } from "../../components/dashboard/statusColors";
import { useAuth } from "../../context/AuthContext";

const RFQ_STATUS_ORDER = ["New", "In Review", "Quotation Sent", "Negotiation", "Accepted", "Rejected", "Closed"];
const ORDER_STATUS_ORDER = ["CONFIRMED", "IN_PRODUCTION", "DISPATCHED", "DELIVERED", "CANCELLED"];

const CARD_CLASSES = "bg-white rounded-2xl border border-slate-200 p-6 shadow-sm";

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

const AdminDashboard = () => {
  const { profile } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-500">
        Loading dashboard...
      </div>
    );
  }

  const totalRfqs = Object.values(data.rfq_status_counts).reduce((a, b) => a + b, 0);
  const totalOrders = Object.values(data.order_status_counts).reduce((a, b) => a + b, 0);
  const maxProductQty = Math.max(...data.top_products.map((p) => p.total_quantity), 1);
  const maxDayCount = Math.max(...data.rfq_over_time.map((d) => d.count), 1);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-orange-600 uppercase tracking-wide">
              {new Date().toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
            </p>
            <h1 className="text-3xl font-bold text-slate-900 mt-1">
              {getGreeting()}{profile?.username ? `, ${profile.username}` : ""}
            </h1>
            <p className="text-slate-500 mt-1">Here's what's happening across RFQs and orders right now.</p>
          </div>

          <div className="flex gap-3">
            <Link
              to="/sales/rfqs"
              className="flex items-center gap-2 bg-white border border-slate-200 hover:border-blue-900 text-slate-700 hover:text-blue-900 px-4 py-2.5 rounded-xl font-medium shadow-sm transition"
            >
              <ClipboardList size={18} />
              RFQ Queue
              <ArrowRight size={14} />
            </Link>
            <Link
              to="/orders"
              className="flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white px-4 py-2.5 rounded-xl font-medium shadow-sm transition"
            >
              <Package size={18} />
              Orders
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* Stat tiles */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <StatTile icon={ClipboardList} label="Total RFQs" value={totalRfqs} tone="blue" />
          <StatTile icon={Package} label="Total Orders" value={totalOrders} tone="orange" />
          <StatTile icon={Users} label="Sales Executives" value={data.sales_performance.length} tone="purple" />
          <StatTile
            icon={TrendingUp}
            label="Top Product"
            value={data.top_products[0]?.product || "—"}
            tone="emerald"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid lg:grid-cols-2 gap-6 mb-6"
        >
          {/* RFQ funnel */}
          <div className={CARD_CLASSES}>
            <h2 className="font-semibold text-slate-900 mb-5 flex items-center gap-2">
              <FileText size={18} className="text-blue-900" />
              RFQ Status Funnel
            </h2>
            <div className="space-y-4">
              {RFQ_STATUS_ORDER.filter((s) => data.rfq_status_counts[s]).map((status) => (
                <BarRow
                  key={status}
                  label={status}
                  value={data.rfq_status_counts[status]}
                  maxValue={totalRfqs}
                  colorClass={RFQ_STATUS_COLORS[status]}
                />
              ))}
              {totalRfqs === 0 && <p className="text-slate-500 text-sm">No RFQs yet.</p>}
            </div>
          </div>

          {/* Order status */}
          <div className={CARD_CLASSES}>
            <h2 className="font-semibold text-slate-900 mb-5 flex items-center gap-2">
              <Package size={18} className="text-orange-500" />
              Order Status
            </h2>
            <div className="space-y-4">
              {ORDER_STATUS_ORDER.filter((s) => data.order_status_counts[s]).map((status) => (
                <BarRow
                  key={status}
                  label={status.replace("_", " ")}
                  value={data.order_status_counts[status]}
                  maxValue={totalOrders}
                  colorClass={ORDER_STATUS_COLORS[status]}
                />
              ))}
              {totalOrders === 0 && <p className="text-slate-500 text-sm">No orders yet.</p>}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="grid lg:grid-cols-2 gap-6 mb-6"
        >
          {/* Top products */}
          <div className={CARD_CLASSES}>
            <h2 className="font-semibold text-slate-900 mb-5 flex items-center gap-2">
              <TrendingUp size={18} className="text-emerald-600" />
              Top Requested Products
            </h2>
            <div className="space-y-4">
              {data.top_products.length === 0 && (
                <p className="text-slate-500 text-sm">No RFQ items yet.</p>
              )}
              {data.top_products.map((p) => (
                <BarRow
                  key={p.product}
                  label={p.product}
                  value={p.total_quantity}
                  maxValue={maxProductQty}
                  colorClass="bg-blue-600"
                />
              ))}
            </div>
          </div>

          {/* RFQs over time */}
          <div className={CARD_CLASSES}>
            <h2 className="font-semibold text-slate-900 mb-5 flex items-center gap-2">
              <Activity size={18} className="text-purple-600" />
              RFQs — Last 30 Days
            </h2>
            <div className="space-y-3">
              {data.rfq_over_time.length === 0 && (
                <p className="text-slate-500 text-sm">No RFQs in this period.</p>
              )}
              {data.rfq_over_time.slice(-14).map((d) => (
                <BarRow
                  key={d.date}
                  label={d.date}
                  value={d.count}
                  maxValue={maxDayCount}
                  colorClass="bg-blue-600"
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Sales performance */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className={`${CARD_CLASSES} mb-6 overflow-x-auto`}
        >
          <h2 className="font-semibold text-slate-900 mb-5 flex items-center gap-2">
            <Users size={18} className="text-blue-900" />
            Sales Performance
          </h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-200">
                <th className="pb-3 pr-4">Sales Executive</th>
                <th className="pb-3 pr-4">Assigned</th>
                <th className="pb-3 pr-4">Accepted</th>
                <th className="pb-3 pr-4">Rejected</th>
                <th className="pb-3 pr-4">Conversion</th>
                <th className="pb-3">Avg Days to Quote</th>
              </tr>
            </thead>
            <tbody>
              {data.sales_performance.map((row) => (
                <tr key={row.sales_executive} className="border-b border-slate-100 last:border-0">
                  <td className="py-3 pr-4 font-medium text-slate-900">{row.sales_executive}</td>
                  <td className="py-3 pr-4">{row.assigned_count}</td>
                  <td className="py-3 pr-4">{row.accepted_count}</td>
                  <td className="py-3 pr-4">{row.rejected_count}</td>
                  <td className="py-3 pr-4">
                    {row.conversion_rate !== null ? `${row.conversion_rate}%` : "—"}
                  </td>
                  <td className="py-3">
                    {row.avg_days_to_quote !== null ? `${row.avg_days_to_quote}d` : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Recent activity */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className={CARD_CLASSES}
        >
          <h2 className="font-semibold text-slate-900 mb-5 flex items-center gap-2">
            <Activity size={18} className="text-orange-500" />
            Recent Activity
          </h2>
          <ul className="space-y-3">
            {data.recent_activity.map((entry, i) => (
              <li key={i} className="flex items-center justify-between text-sm border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                <span className="text-slate-700">
                  <span className="font-medium text-slate-900">{entry.actor__username || "System"}</span>
                  {" — "}
                  {entry.action.replace(/_/g, " ").toLowerCase()}
                  {entry.description && <span className="text-slate-500"> ({entry.description})</span>}
                </span>
                <span className="text-slate-400 shrink-0 ml-4">
                  {new Date(entry.created_at).toLocaleString()}
                </span>
              </li>
            ))}
            {data.recent_activity.length === 0 && (
              <p className="text-slate-500 text-sm">No activity yet.</p>
            )}
          </ul>
        </motion.div>

      </div>
    </div>
  );
};

export default AdminDashboard;
