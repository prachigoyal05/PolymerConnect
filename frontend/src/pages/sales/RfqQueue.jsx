import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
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
    return (
      <div className="max-w-5xl mx-auto px-6 py-24 text-center text-slate-500">Loading...</div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 md:py-16">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">RFQ Queue</h1>

      {rfqs.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 border border-slate-200 rounded-2xl">
          <p className="text-slate-600">No RFQs right now.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {rfqs.map((rfq, index) => (
            <motion.div
              key={rfq.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
            >
              <Link
                to={`/sales/rfqs/${rfq.id}`}
                className="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-slate-300 transition"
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
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RfqQueue;
