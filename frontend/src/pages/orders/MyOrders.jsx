import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getOrders } from "../../services/orderService";
import RfqStatusBadge from "../../components/rfq/RfqStatusBadge";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrders()
      .then(setOrders)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="max-w-4xl mx-auto px-6 py-16">Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Orders</h1>

      {orders.length === 0 ? (
        <p className="text-slate-600">No orders yet.</p>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Link
              key={order.id}
              to={`/orders/${order.id}`}
              className="flex items-center justify-between bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition"
            >
              <div>
                <p className="font-semibold text-slate-900">{order.order_number}</p>
                <p className="text-sm text-slate-500">
                  {order.customer} &middot; {order.delivery_location}
                </p>
              </div>
              <RfqStatusBadge status={order.status} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
