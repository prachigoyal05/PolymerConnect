import api from "../api/api";

export const submitRfq = async (data) => {
  const response = await api.post("rfq/submit/", data);
  return response.data;
};

export const getRfqs = async () => {
  const response = await api.get("rfq/");
  return response.data.results;
};

export const getRfqDetail = async (id) => {
  const response = await api.get(`rfq/${id}/`);
  return response.data;
};

export const updateRfqStatus = async (id, newStatus, note = "") => {
  const response = await api.patch(`rfq/${id}/status/`, { status: newStatus, note });
  return response.data;
};

export const assignRfq = async (id, userId) => {
  const response = await api.patch(`rfq/${id}/assign/`, { assigned_to: userId });
  return response.data;
};

export const addRfqNote = async (id, data) => {
  const response = await api.post(`rfq/${id}/notes/`, data);
  return response.data;
};
