import api from "../api/api";

export const loginUser = async (credentials) => {
    const response = await api.post("accounts/login/", credentials);
    return response.data;
};

export const registerUser = async (userData) => {
    const response = await api.post("accounts/register/", userData);
    return response.data;
};