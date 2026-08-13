const STATUS_STYLES = {
  New: "bg-slate-100 text-slate-700",
  "In Review": "bg-amber-100 text-amber-800",
  "Quotation Sent": "bg-blue-100 text-blue-800",
  Negotiation: "bg-purple-100 text-purple-800",
  Accepted: "bg-green-100 text-green-800",
  Rejected: "bg-red-100 text-red-800",
  Closed: "bg-gray-200 text-gray-700",
  CONFIRMED: "bg-blue-100 text-blue-800",
  IN_PRODUCTION: "bg-amber-100 text-amber-800",
  DISPATCHED: "bg-purple-100 text-purple-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
  DRAFT: "bg-slate-100 text-slate-700",
  SENT: "bg-blue-100 text-blue-800",
  ACCEPTED: "bg-green-100 text-green-800",
  REJECTED: "bg-red-100 text-red-800",
  EXPIRED: "bg-gray-200 text-gray-700",
};

const RfqStatusBadge = ({ status }) => (
  <span
    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
      STATUS_STYLES[status] || "bg-slate-100 text-slate-700"
    }`}
  >
    {status}
  </span>
);

export default RfqStatusBadge;
