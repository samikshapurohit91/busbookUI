import axios from "axios";
import { User } from "@/types";

const API_URL = "http://localhost:8082/api/users";

export const registerUser = async (userData: any): Promise<User> => {
  const res = await axios.post(`${API_URL}/register`, userData);
  return res.data;
};

export const loginUser = async (credentials: { email: string; password: string }): Promise<User> => {
  const res = await axios.post(`${API_URL}/login`, credentials);
  return res.data;
};