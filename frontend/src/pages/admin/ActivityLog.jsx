import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity, ChevronLeft, ChevronRight } from "lucide-react";
import { getAuditLog } from "../../services/auditLogService";

const ActivityLog = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch audit log page from server when page changes
    setLoading(true);
    getAuditLog(page)
      .then((data) => {
        setEntries(data.results);
        setHasNext(Boolean(data.next));
      })
      .finally(() => setLoading(false));
  }, [page]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center text-slate-500">Loading...</div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 md:py-16">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Activity Log</h1>

      {entries.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 border border-slate-200 rounded-2xl">
          <p className="text-slate-600">No activity yet.</p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6"
        >
          <ul className="space-y-3">
            {entries.map((entry) => (
              <li
                key={entry.id}
                className="flex items-center justify-between text-sm border-b border-slate-100 pb-3 last:border-0 last:pb-0"
              >
                <span className="text-slate-700 flex items-start gap-2">
                  <Activity size={15} className="text-orange-500 mt-0.5 shrink-0" />
                  <span>
                    <span className="font-medium text-slate-900">{entry.actor || "System"}</span>
                    {" — "}
                    {entry.action_display.toLowerCase()}
                    {entry.description && <span className="text-slate-500"> ({entry.description})</span>}
                  </span>
                </span>
                <span className="text-slate-400 shrink-0 ml-4">
                  {new Date(entry.created_at).toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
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

export default ActivityLog;
