// import api from "./api";
// import { Bus } from "@/types";

// // Get all buses
// export const getBuses = async (): Promise<Bus[]> => {
//   const response = await api.get("/buses");
//   return response.data;
// };

// // Add new bus
// export const addBus = async (bus: Bus): Promise<Bus> => {
//   const response = await api.post("/buses", bus);
//   return response.data;
// };

// // Update bus
// export const updateBus = async (id: number, bus: Bus): Promise<Bus> => {
//   const response = await api.put(`/buses/${id}`, bus);
//   return response.data;
// };

// // Delete bus
// export const deleteBus = async (id: number): Promise<void> => {
//   await api.delete(`/buses/${id}`);
// };



// import api from "./api";
// import { Bus } from "@/types";

// // Get all buses
// export const getBuses = async (): Promise<Bus[]> => {
//   const response = await api.get("/buses");
//   return response.data;
// };

// // Add bus (id backend generate karega)
// export const addBus = async (bus: Omit<Bus, "id">): Promise<Bus> => {
//   const response = await api.post("/buses", bus);
//   return response.data;
// };

// // Update bus
// export const updateBus = async (
//   id: number,
//   bus: Omit<Bus, "id">
// ): Promise<Bus> => {
//   const response = await api.put(`/buses/${id}`, bus);
//   return response.data;
// };

// // Delete bus
// export const deleteBus = async (id: number): Promise<void> => {
//   await api.delete(`/buses/${id}`);
// };


// import axios from "axios";

// const API_URL = "http://localhost:8082/api/buses";

// export const getBuses = async () => {
//   const res = await axios.get(API_URL);
//   return res.data;
// };

// export const addBus = async (bus: any) => {
//   const res = await axios.post(API_URL, bus);
//   return res.data;
// };

// export const updateBus = async (id: number, bus: any) => {
//   const res = await axios.put(`${API_URL}/${id}`, bus);
//   return res.data;
// };

// export const deleteBus = async (id: number) => {
//   await axios.delete(`${API_URL}/${id}`);
// };




// import axios from "axios";

// const API_URL = "http://localhost:8082/api/buses";

// export interface Bus {
//   id?: number;
//   name: string;
//   operator: string;
//   from: string;
//   to: string;
//   departureTime: string;
//   arrivalTime: string;
//   duration: string;
//   price: number;
//   totalSeats: number;
//   availableSeats: number;
//   amenities: string[];
//   rating: number;
//   busType: string;
//   date: string;
// }

// // 🔹 Get all buses
// export const getBuses = async (): Promise<Bus[]> => {
//   const res = await axios.get(API_URL);
//   return res.data;
// };

// // 🔹 Add bus
// export const addBus = async (bus: Bus): Promise<Bus> => {
//   const res = await axios.post(API_URL, bus);
//   return res.data;
// };

// // 🔹 Update bus
// export const updateBus = async (id: number, bus: Bus): Promise<Bus> => {
//   const res = await axios.put(`${API_URL}/${id}`, bus);
//   return res.data;
// };

// // 🔹 Delete bus
// export const deleteBus = async (id: number): Promise<void> => {
//   await axios.delete(`${API_URL}/${id}`);
// };



// // src/services/busService.ts
// import axios from "axios";

// const API_BASE = "http://localhost:8082/api/buses";

// // GET all buses
// export const getBuses = async () => {
//   const res = await axios.get(API_BASE);
//   return res.data;
// };

// // ADD bus
// export const addBus = async (bus: any) => {
//   const res = await axios.post(API_BASE, bus);
//   return res.data;
// };

// // UPDATE bus
// export const updateBus = async (id: number, bus: any) => {
//   const res = await axios.put(`${API_BASE}/${id}`, bus);
//   return res.data;
// };

// // DELETE bus
// export const deleteBus = async (id: number) => {
//   await axios.delete(`${API_BASE}/${id}`);
// };

import {Bus} from "@/types";
import axios from "axios";

const API_BASE_URL = "http://localhost:8082/api/buses";

// ===== Bus Type (Backend ke according) =====
// export interface Bus {
//   id?: number;
//   name: string;
//   operator: string;
//   from: string;
//   to: string;
//   departureTime: string;
//   arrivalTime: string;
//   duration: string;
//   price: number;
//   totalSeats: number;
//   availableSeats: number;
//   amenities: string[];
//   rating: number;
//   busType: string;
//   date: string;
// }

//
// ===== GET ALL BUSES =====
//
// export const getBuses = async (): Promise<Bus[]> => {
//   const response = await axios.get(API_BASE_URL);
//   return response.data;
// };

export const getBuses = async (): Promise<Bus[]> => {
  const response = await axios.get(API_BASE_URL);
  return response.data.map((bus: any) => ({
    // ...bus,
    // bookedSeats: bus.bookedSeats || [], // ensure bookedSeats exists

  id: bus.id,
    name: bus.name,
    operator: bus.operator,
    from: bus.from,      // ✅ backend fromLocation -> frontend from
    to: bus.to,          // ✅ backend toLocation -> frontend to
    departureTime: bus.departureTime,
    arrivalTime: bus.arrivalTime,
    duration: bus.duration,
    price: bus.price,
    totalSeats: bus.totalSeats,
    availableSeats: bus.availableSeats || bus.totalSeats,
    bookedSeats: bus.bookedSeats || [],
    amenities: bus.amenities || [],
    rating: bus.rating || 0,
    busType: bus.busType,
    date: bus.date,

  }));
};



//
// ===== ADD BUS =====
//
export const addBus = async (bus: Bus): Promise<Bus> => {
  const response = await axios.post(API_BASE_URL, bus);
  return response.data;
};

//
// ===== UPDATE BUS =====
//
export const updateBus = async (id: number, bus: Bus): Promise<Bus> => {
  const response = await axios.put(`${API_BASE_URL}/${id}`, bus);
  return response.data;
};

//
// ===== DELETE BUS =====
//
export const deleteBus = async (id: number): Promise<void> => {
  await axios.delete(`${API_BASE_URL}/${id}`);
};

//
// ===== GET BUS BY ID =====
//
export const getBusById = async (id: number): Promise<Bus> => {
  const response = await axios.get(`${API_BASE_URL}/${id}`);
 // return response.data;
  const bus = response.data;
  return {
    id: bus.id,
    name: bus.name,
    operator: bus.operator,
    from: bus.fromLocation,
    to: bus.toLocation,
    departureTime: bus.departureTime,
    arrivalTime: bus.arrivalTime,
    duration: bus.duration,
    price: bus.price,
    totalSeats: bus.totalSeats,
    availableSeats: bus.availableSeats || bus.totalSeats,
    bookedSeats: bus.bookedSeats || [],
    amenities: bus.amenities || [],
    rating: bus.rating || 0,
    busType: bus.busType,
    date: bus.date,
  };
};







