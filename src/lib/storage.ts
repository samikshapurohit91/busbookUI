import { User, Bus, Booking } from '@/types';

// Storage keys
const STORAGE_KEYS = {
  USERS: 'busBooking_users',
  BUSES: 'busBooking_buses',
  BOOKINGS: 'busBooking_bookings',
  CURRENT_USER: 'busBooking_currentUser',
  SEARCH_PARAMS: 'busBooking_searchParams',
} as const;

// Demo data
const demoBuses: Bus[] = [
  {
    id: 'bus-1',
    name: 'Royal Express',
    operator: 'Royal Travels',
    from: 'New York',
    to: 'Boston',
    departureTime: '06:00',
    arrivalTime: '10:30',
    duration: '4h 30m',
    price: 45,
    totalSeats: 36,
    availableSeats: 28,
    bookedSeats: ['1A', '1B', '2A', '2B', '3A', '3B', '4A', '4B'],
    amenities: ['WiFi', 'AC', 'Charging Port', 'Blanket'],
    rating: 4.5,
    busType: 'Volvo Multi-Axle',
    date: new Date().toISOString().split('T')[0],
  },
  {
    id: 'bus-2',
    name: 'City Connect',
    operator: 'Metro Lines',
    from: 'New York',
    to: 'Boston',
    departureTime: '08:30',
    arrivalTime: '13:00',
    duration: '4h 30m',
    price: 35,
    totalSeats: 36,
    availableSeats: 32,
    bookedSeats: ['1A', '1B', '5A', '5B'],
    amenities: ['AC', 'Charging Port'],
    rating: 4.2,
    busType: 'AC Seater',
    date: new Date().toISOString().split('T')[0],
  },
  {
    id: 'bus-3',
    name: 'Night Rider',
    operator: 'Premium Travels',
    from: 'New York',
    to: 'Boston',
    // from: 'Mumbai',
    // to:'Pune',
    departureTime: '22:00',
    arrivalTime: '02:30',
    duration: '4h 30m',
    price: 55,
    totalSeats: 30,
    availableSeats: 25,
    bookedSeats: ['1A', '1B', '2A', '2B', '3A'],
    amenities: ['WiFi', 'AC', 'Charging Port', 'Blanket', 'Snacks', 'Water'],
    rating: 4.8,
    busType: 'AC Sleeper',
    date: new Date().toISOString().split('T')[0],
  },
  {
    id: 'bus-4',
    name: 'Budget Express',
    operator: 'Economy Bus',
    from: 'Los Angeles',
    to: 'San Francisco',
    departureTime: '07:00',
    arrivalTime: '13:00',
    duration: '6h 00m',
    price: 40,
    totalSeats: 40,
    availableSeats: 35,
    bookedSeats: ['1A', '1B', '2A', '2B', '3A'],
    amenities: ['AC'],
    rating: 3.9,
    busType: 'AC Seater',
    date: new Date().toISOString().split('T')[0],
  },
  {
    id: 'bus-5',
    name: 'Luxury Liner',
    operator: 'VIP Travels',
    from: 'Los Angeles',
    to: 'San Francisco',
    departureTime: '10:00',
    arrivalTime: '16:00',
    duration: '6h 00m',
    price: 75,
    totalSeats: 24,
    availableSeats: 20,
    bookedSeats: ['1A', '1B', '2A', '2B'],
    amenities: ['WiFi', 'AC', 'Charging Port', 'Blanket', 'Snacks', 'Water', 'TV', 'Recliner Seats'],
    rating: 4.9,
    busType: 'Volvo Multi-Axle',
    date: new Date().toISOString().split('T')[0],
  },
];

const demoAdmin: User = {
  id: 'admin-1',
  email: 'admin@busbook.com',
  password: 'admin123',
  name: 'Admin User',
  phone: '1234567890',
  isAdmin: true,
  createdAt: new Date().toISOString(),
};

// Initialize demo data
export function initializeStorage(): void {
  if (!localStorage.getItem(STORAGE_KEYS.BUSES)) {
    localStorage.setItem(STORAGE_KEYS.BUSES, JSON.stringify(demoBuses));
  }
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([demoAdmin]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify([]));
  }
}

// User operations
export function getUsers(): User[] {
  const data = localStorage.getItem(STORAGE_KEYS.USERS);
  return data ? JSON.parse(data) : [];
}

export function getUserByEmail(email: string): User | undefined {
  return getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
}

export function createUser(user: Omit<User, 'id' | 'createdAt' | 'isAdmin'>): User {
  const users = getUsers();
  const newUser: User = {
    ...user,
    id: `user-${Date.now()}`,
    isAdmin: false,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  return newUser;
}

export function getCurrentUser(): User | null {
  const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return data ? JSON.parse(data) : null;
}

export function setCurrentUser(user: User | null): void {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
}

// Bus operations
export function getBuses(): Bus[] {
  const data = localStorage.getItem(STORAGE_KEYS.BUSES);
  return data ? JSON.parse(data) : [];
}

export function getBusById(id: string): Bus | undefined {
  return getBuses().find(b => b.id === id);
}

export function searchBuses(from: string, to: string, date: string): Bus[] {
  return getBuses().filter(bus => 
    bus.from.toLowerCase() === from.toLowerCase() &&
    bus.to.toLowerCase() === to.toLowerCase() &&
    bus.date === date
  );
}

export function addBus(bus: Omit<Bus, 'id'>): Bus {
  const buses = getBuses();
  const newBus: Bus = {
    ...bus,
    id: `bus-${Date.now()}`,
  };
  buses.push(newBus);
  localStorage.setItem(STORAGE_KEYS.BUSES, JSON.stringify(buses));
  return newBus;
}

export function updateBus(id: string, updates: Partial<Bus>): Bus | undefined {
  const buses = getBuses();
  const index = buses.findIndex(b => b.id === id);
  if (index === -1) return undefined;
  
  buses[index] = { ...buses[index], ...updates };
  localStorage.setItem(STORAGE_KEYS.BUSES, JSON.stringify(buses));
  return buses[index];
}

export function deleteBus(id: string): boolean {
  const buses = getBuses();
  const filtered = buses.filter(b => b.id !== id);
  if (filtered.length === buses.length) return false;
  
  localStorage.setItem(STORAGE_KEYS.BUSES, JSON.stringify(filtered));
  return true;
}

// Booking operations
export function getBookings(): Booking[] {
  const data = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
  return data ? JSON.parse(data) : [];
}

export function getBookingById(id: string): Booking | undefined {
  return getBookings().find(b => b.id === id);
}

export function getUserBookings(userId: string): Booking[] {
  return getBookings().filter(b => b.userId === userId);
}

export function createBooking(booking: Omit<Booking, 'id' | 'bookingDate' | 'status'>): Booking {
  const bookings = getBookings();
  const newBooking: Booking = {
    ...booking,
    id: `BK${Date.now().toString().slice(-8)}`,
    bookingDate: new Date().toISOString(),
    status: 'confirmed',
  };
  bookings.push(newBooking);
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  
  // Update bus booked seats
  const bus = getBusById(booking.busId);
  if (bus) {
    updateBus(bus.id, {
      bookedSeats: [...bus.bookedSeats, ...booking.selectedSeats],
      availableSeats: bus.availableSeats - booking.selectedSeats.length,
    });
  }
  
  return newBooking;
}

export function cancelBooking(id: string): boolean {
  const bookings = getBookings();
  const index = bookings.findIndex(b => b.id === id);
  if (index === -1) return false;
  
  const booking = bookings[index];
  bookings[index] = { ...booking, status: 'cancelled' };
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  
  // Restore bus seats
  const bus = getBusById(booking.busId);
  if (bus) {
    updateBus(bus.id, {
      bookedSeats: bus.bookedSeats.filter(s => !booking.selectedSeats.includes(s)),
      availableSeats: bus.availableSeats + booking.selectedSeats.length,
    });
  }
  
  return true;
}

// Search params
export function saveSearchParams(params: { from: string; to: string; date: string }): void {
  localStorage.setItem(STORAGE_KEYS.SEARCH_PARAMS, JSON.stringify(params));
}

export function getSearchParams(): { from: string; to: string; date: string } | null {
  const data = localStorage.getItem(STORAGE_KEYS.SEARCH_PARAMS);
  return data ? JSON.parse(data) : null;
}

// Popular cities for autocomplete
export const popularCities = [
  // 'New York',
  // 'Boston',
  // 'Los Angeles',
  // 'San Francisco',
  // 'Chicago',
  // 'Miami',
  // 'Seattle',
  // 'Denver',
  // 'Austin',
  // 'Philadelphia',
  // 'Washington DC',
  // 'Las Vegas',
  // 'Mumbai',
  // 'Pune',
  // 'Amaravati',
  // 'Solapur',
  // 'Satara',
  // 'Sangli',
  // 'Jalgaon',
  // 'Bhusawal',
  // 'Akola',
  // 'Ahilyanagar',
  // 'Chhatrapati Sambhajinagar',
  // 'Nashik',

  'Ahilyanagar',
'Akola',
'Amravati',
'Chhatrapati Sambhajinagar',
'Beed',
'Bhandara',
'Buldhana',
'Chandrapur',
'Dhule',
'Gadchiroli',
'Gondia',
'Hingoli',
'Jalgaon',
'Jalna',
'Kolhapur',
'Latur',
'Mumbai City',
'Mumbai Suburban',
'Nagpur',
'Nanded',
'Nandurbar',
'Nashik',
'Dharashiv',
'Palghar',
'Parbhani',
'Pune',
'Raigad',
'Ratnagiri',
'Sangli',
'Satara',
'Sindhudurg',
'Solapur',
'Thane',
'Wardha',
'Washim',
'Yavatmal'
];

// Generate unique booking ID
export function generateBookingId(): string {
  return `BK${Date.now().toString().slice(-8)}`;
}
