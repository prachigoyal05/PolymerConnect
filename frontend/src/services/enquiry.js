import api from "../api/api";

export const submitEnquiry = (data) => {
    return api.post("enquiries/", data);
};