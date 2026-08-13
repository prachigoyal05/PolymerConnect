import api from "../api/api";

export const getAuditLog = async (page = 1) => {
  const response = await api.get("core/audit-log/", { params: { page } });
  return response.data;
};
