import axios from "axios";
import { URL } from "./types";

const API_URL = import.meta.env.VITE_API_URL || "/api";

const apiClient = axios.create({
  baseURL: API_URL,
});

export const shortenUrl = async (longUrl: string): Promise<URL> => {
  const response = await apiClient.post<URL>("/", { url: longUrl });
  return response.data;
};

export const deleteUrl = async (id: string): Promise<void> => {
  await apiClient.delete(`/${id}`);
};
