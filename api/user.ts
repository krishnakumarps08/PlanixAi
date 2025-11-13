import api from "./axios";

export const getUserById = async (id: string) => {
  const response = await api.get(`/user/${id}`);
  return response.data;
};
