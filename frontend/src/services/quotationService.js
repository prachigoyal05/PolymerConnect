import api from "../api/api";

export const getAllQuotations = async (page = 1) => {
  const response = await api.get("quotations/", { params: { page } });
  return response.data;
};

export const getQuotationsForRfq = async (rfqId) => {
  const response = await api.get(`quotations/rfq/${rfqId}/`);
  return response.data;
};

export const createQuotation = async (rfqId, data) => {
  const response = await api.post(`quotations/rfq/${rfqId}/`, data);
  return response.data;
};

export const sendQuotation = async (id) => {
  const response = await api.post(`quotations/${id}/send/`);
  return response.data;
};

export const acceptQuotation = async (id) => {
  const response = await api.post(`quotations/${id}/accept/`);
  return response.data;
};

export const rejectQuotation = async (id) => {
  const response = await api.post(`quotations/${id}/reject/`);
  return response.data;
};

export const downloadQuotationPdf = async (id) => {
  const response = await api.get(`quotations/${id}/pdf/`, { responseType: "blob" });
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `quotation_${id}.pdf`);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};
