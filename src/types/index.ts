// User types
export interface User {
  id: number;
 
  email: string;
  password: string;
  name: string;
  phone: string;
  isAdmin: boolean;
  createdAt: string;
}

// Bus types
export interface Bus {
 //id:string;
  id:number;
  name: string;
  operator: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  price: number;
  totalSeats: number;
  availableSeats: number;
  bookedSeats: string[];
  amenities: string[];
  rating: number;
  busType: 'AC Sleeper' | 'Non-AC Sleeper' | 'AC Seater' | 'Non-AC Seater' | 'Volvo Multi-Axle';
  date: string;
}

// Booking types
export interface Booking {
  //id: string;
 id:number;
  busId: string;
  userId: string;
  passengerName: string;
  passengerEmail: string;
  passengerPhone: string;
  selectedSeats: string[];
  totalAmount: number;
  status: 'confirmed' | 'cancelled' | 'pending';
  bookingDate: string;
  journeyDate: string;
  from: string;
  to: string;
  busName: string;
  departureTime: string;
}





// Search types
export interface SearchParams {
  from: string;
  to: string;
  date: string;
}

// Auth context types
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
}
