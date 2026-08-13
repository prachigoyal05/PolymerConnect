import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import { getRfqs } from "../../services/rfqService";
import RfqStatusBadge from "../../components/rfq/RfqStatusBadge";

const MyRfqs = () => {
  const [rfqs, setRfqs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRfqs()
      .then(setRfqs)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center text-slate-500">Loading...</div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 md:py-16">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">My Requests for Quote</h1>

      {rfqs.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 border border-slate-200 rounded-2xl">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
            <FileText size={24} className="text-blue-900" />
          </div>
          <p className="text-slate-600">
            You haven't submitted any requests yet.{" "}
            <Link to="/products" className="text-blue-900 font-semibold hover:text-orange-600 transition">
              Browse products
            </Link>
          </p>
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
                to={`/my-rfqs/${rfq.id}`}
                className="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-slate-300 transition"
              >
                <div>
                  <p className="font-semibold text-slate-900">RFQ #{rfq.id}</p>
                  <p className="text-sm text-slate-500">
                    {rfq.item_count} item(s) &middot; {rfq.delivery_location}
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

export default MyRfqs;
