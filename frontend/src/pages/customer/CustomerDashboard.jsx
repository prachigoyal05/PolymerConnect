import { useEffect, useState } from "react";
import { ClipboardList, Package } from "lucide-react";
import { getDashboard } from "../../services/dashboardService";
import StatTile from "../../components/dashboard/StatTile";
import BarRow from "../../components/dashboard/BarRow";
import { ORDER_STATUS_COLORS, RFQ_STATUS_COLORS } from "../../components/dashboard/statusColors";

const RFQ_STATUS_ORDER = ["New", "In Review", "Quotation Sent", "Negotiation", "Accepted", "Rejected", "Closed"];
const ORDER_STATUS_ORDER = ["CONFIRMED", "IN_PRODUCTION", "DISPATCHED", "DELIVERED", "CANCELLED"];

const CustomerDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return <div className="max-w-3xl mx-auto px-6 py-16">Loading dashboard...</div>;
  }

  const totalRfqs = Object.values(data.own_rfq_status_counts).reduce((a, b) => a + b, 0);
  const totalOrders = Object.values(data.own_order_status_counts).reduce((a, b) => a + b, 0);

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">My Dashboard</h1>

      <div className="grid sm:grid-cols-2 gap-5 mb-10">
        <StatTile icon={ClipboardList} label="My RFQs" value={totalRfqs} />
        <StatTile icon={Package} label="My Orders" value={totalOrders} />
      </div>

      <div className="grid sm:grid-cols-2 gap-6">

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-900 mb-5">RFQ Status</h2>
          <div className="space-y-4">
            {RFQ_STATUS_ORDER.filter((s) => data.own_rfq_status_counts[s]).map((status) => (
              <BarRow
                key={status}
                label={status}
                value={data.own_rfq_status_counts[status]}
                maxValue={totalRfqs}
                colorClass={RFQ_STATUS_COLORS[status]}
              />
            ))}
            {totalRfqs === 0 && <p className="text-slate-500 text-sm">No RFQs yet.</p>}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-900 mb-5">Order Status</h2>
          <div className="space-y-4">
            {ORDER_STATUS_ORDER.filter((s) => data.own_order_status_counts[s]).map((status) => (
              <BarRow
                key={status}
                label={status.replace("_", " ")}
                value={data.own_order_status_counts[status]}
                maxValue={totalOrders}
                colorClass={ORDER_STATUS_COLORS[status]}
              />
            ))}
            {totalOrders === 0 && <p className="text-slate-500 text-sm">No orders yet.</p>}
          </div>
        </div>

      </div>

    </div>
  );
};

export default CustomerDashboard;
