import axiosInstance from "./axiosInstance";

export const apiGet = async <T>(
  path: string,
  params?: Record<string, unknown>,
): Promise<T> => {
  const response = await axiosInstance.get<T>(path, { params });
  return response.data;
};

export const apiPost = async <T>(
  path: string,
  payload?: Record<string, unknown>,
): Promise<T> => {
  const response = await axiosInstance.post<T>(path, payload);
  return response.data;
};

export const apiPut = async <T>(
  path: string,
  payload?: Record<string, unknown>,
): Promise<T> => {
  const response = await axiosInstance.put<T>(path, payload);
  return response.data;
};

export const apiDelete = async <T>(path: string): Promise<T> => {
  const response = await axiosInstance.delete<T>(path);
  return response.data;
};
