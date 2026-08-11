import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getRfqs } from "../../services/rfqService";
import RfqStatusBadge from "../../components/rfq/RfqStatusBadge";

const RfqQueue = () => {
  const [rfqs, setRfqs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRfqs()
      .then(setRfqs)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="max-w-5xl mx-auto px-6 py-16">Loading...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">RFQ Queue</h1>

      {rfqs.length === 0 ? (
        <p className="text-slate-600">No RFQs right now.</p>
      ) : (
        <div className="space-y-3">
          {rfqs.map((rfq) => (
            <Link
              key={rfq.id}
              to={`/sales/rfqs/${rfq.id}`}
              className="flex items-center justify-between bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition"
            >
              <div>
                <p className="font-semibold text-slate-900">
                  RFQ #{rfq.id} — {rfq.customer}
                </p>
                <p className="text-sm text-slate-500">
                  {rfq.company_name || "No company given"} &middot; {rfq.item_count} item(s)
                  &middot; {rfq.delivery_location}
                </p>
                <p className="text-xs text-slate-400">
                  {rfq.assigned_to ? `Assigned to ${rfq.assigned_to}` : "Unassigned"}
                </p>
              </div>
              <RfqStatusBadge status={rfq.status} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default RfqQueue;
