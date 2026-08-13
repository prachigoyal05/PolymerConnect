import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, FileText } from "lucide-react";
import { getAllQuotations } from "../../services/quotationService";
import RfqStatusBadge from "../../components/rfq/RfqStatusBadge";

const AllQuotations = () => {
  const [quotations, setQuotations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch quotations page from server when page changes
    setLoading(true);
    getAllQuotations(page)
      .then((data) => {
        setQuotations(data.results);
        setHasNext(Boolean(data.next));
      })
      .finally(() => setLoading(false));
  }, [page]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-24 text-center text-slate-500">Loading...</div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">All Quotations</h1>

      {quotations.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 border border-slate-200 rounded-2xl">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
            <FileText size={24} className="text-blue-900" />
          </div>
          <p className="text-slate-600">No quotations yet.</p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-x-auto"
        >
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-200">
                <th className="p-4">RFQ</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Company</th>
                <th className="p-4">Version</th>
                <th className="p-4">Status</th>
                <th className="p-4">Total</th>
                <th className="p-4">Prepared By</th>
                <th className="p-4">Created</th>
              </tr>
            </thead>
            <tbody>
              {quotations.map((q) => (
                <tr key={q.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 transition">
                  <td className="p-4">
                    <Link
                      to={`/sales/rfqs/${q.rfq}`}
                      className="text-blue-900 font-medium hover:text-orange-600 transition"
                    >
                      RFQ #{q.rfq}
                    </Link>
                  </td>
                  <td className="p-4">{q.customer}</td>
                  <td className="p-4 text-slate-600">{q.company_name || "—"}</td>
                  <td className="p-4">v{q.version}</td>
                  <td className="p-4">
                    <RfqStatusBadge status={q.status} />
                  </td>
                  <td className="p-4 font-medium text-slate-900">Rs. {q.total_amount}</td>
                  <td className="p-4 text-slate-600">{q.prepared_by || "—"}</td>
                  <td className="p-4 text-slate-500">{new Date(q.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}

      {(page > 1 || hasNext) && (
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="flex items-center gap-1 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-700 hover:border-orange-400 disabled:opacity-40 disabled:hover:border-slate-300 transition"
          >
            <ChevronLeft size={18} />
            Prev
          </button>
          <span className="text-slate-600">Page {page}</span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={!hasNext}
            className="flex items-center gap-1 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-700 hover:border-orange-400 disabled:opacity-40 disabled:hover:border-slate-300 transition"
          >
            Next
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
};

export default AllQuotations;
