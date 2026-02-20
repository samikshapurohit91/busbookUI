// import api from "./api";

// import axios from "axios";

// const API_BASE_URL = "http://localhost:8082/api/bookings";
// import { Booking } from "@/types";
// import {Bus} from "@/types";

// // ✅ Create booking
// export const createBooking = (data: {
//   userId: number;
//   busId: number;
//   selectedSeats: string[];
//   passengerName: string;
//   passengerEmail: string;
//   totalAmount: number;
// }) => {
//   return api.post<Booking>("/bookings", data);
// };

// // ✅ Get all bookings (Admin)
// export const getAllBookings = () => {
//   return api.get<Booking[]>("/bookings");
// };

// // ✅ Get bookings by user
// export const getUserBookings= (userId: number) => {
//   return api.get<Booking[]>(`/bookings/user/${userId}`);
// };

// // ✅ Cancel booking
// export const cancelBooking = (bookingId: number) => {
//   return api.put(`/bookings/cancel/${bookingId}`);
// };


// export const getBusById = async (id: number): Promise<Bus> => {
//   const response = await axios.get(`${API_BASE_URL}/${id}`);
//   return response.data;
// };





import axios from "axios";
import { Booking } from "@/types";

const API_BASE_URL = "http://localhost:8082/api/bookings";

// ✅ Create booking
export const createBooking = async (booking: Booking): Promise<Booking> => {
  const response = await axios.post(API_BASE_URL, booking);
  return response.data;
};

// ✅ Get bookings by user (My Bookings)
export const getBookingsByUser = async (userId: number | string) => {
  const response = await axios.get(`${API_BASE_URL}/user/${userId}`);
  return response.data;
};

// ✅ Cancel booking
export const cancelBooking = async (id: number) => {
  const response = await axios.put(`${API_BASE_URL}/cancel/${id}`);
  return response.data;
};


export const getBookingById = async (id: string): Promise<Booking> => {
  const response = await axios.get(`${API_BASE_URL}/${id}`);
  //return response.data;
  const b = response.data;
  return {
    ...b,
    from: b.fromLocation, // map fromLocation -> from
    to: b.toLocation,     // map toLocation -> to
  };
};



export const getAllBookings = async (): Promise<Booking[]> => {
  const response = await axios.get(API_BASE_URL);
  return response.data;
};



export async function fetchBookingById(id: number): Promise<Booking> {
  const response = await fetch(`/api/bookings/${id}`);
  const data = await response.json();

  // Backend ke field names ko frontend ke field names me map karo
  return {
    ...data,
    from: data.fromLocation || "Unknown City",
    to: data.toLocation || "Unknown City",
  };

}
