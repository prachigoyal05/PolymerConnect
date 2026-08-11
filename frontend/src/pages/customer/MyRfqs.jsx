import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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
    return <div className="max-w-4xl mx-auto px-6 py-16">Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">My Requests for Quote</h1>

      {rfqs.length === 0 ? (
        <p className="text-slate-600">
          You haven't submitted any requests yet.{" "}
          <Link to="/products" className="text-blue-900 font-medium hover:underline">
            Browse products
          </Link>
        </p>
      ) : (
        <div className="space-y-3">
          {rfqs.map((rfq) => (
            <Link
              key={rfq.id}
              to={`/my-rfqs/${rfq.id}`}
              className="flex items-center justify-between bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition"
            >
              <div>
                <p className="font-semibold text-slate-900">RFQ #{rfq.id}</p>
                <p className="text-sm text-slate-500">
                  {rfq.item_count} item(s) &middot; {rfq.delivery_location}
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

export default MyRfqs;
