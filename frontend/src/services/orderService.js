import api from "../api/api";

export const getOrders = async () => {
  const response = await api.get("orders/");
  return response.data.results;
};

export const getOrderDetail = async (id) => {
  const response = await api.get(`orders/${id}/`);
  return response.data;
};

export const updateOrderStatus = async (id, newStatus, note = "") => {
  const response = await api.patch(`orders/${id}/status/`, { status: newStatus, note });
  return response.data;
};

export const updateOrderPaymentStatus = async (id, paymentStatus) => {
  const response = await api.patch(`orders/${id}/payment-status/`, {
    payment_status: paymentStatus,
  });
  return response.data;
};
