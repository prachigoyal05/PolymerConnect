import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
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
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center text-slate-500">Loading...</div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 md:py-16">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 border border-slate-200 rounded-2xl">
          <p className="text-slate-600">No orders yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
            >
              <Link
                to={`/orders/${order.id}`}
                className="flex items-center justify-between bg-white border border-slate-200 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-slate-300 transition"
              >
                <div>
                  <p className="font-semibold text-slate-900">{order.order_number}</p>
                  <p className="text-sm text-slate-500">
                    {order.customer} &middot; {order.delivery_location}
                  </p>
                </div>
                <RfqStatusBadge status={order.status} />
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
