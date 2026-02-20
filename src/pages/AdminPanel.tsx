import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { getBuses, addBus, updateBus, deleteBus } from '@/services/busService';
//import { getBuses, getBookings, addBus, updateBus, deleteBus, popularCities } from  '@/lib/storage';
import {  popularCities } from  '@/lib/storage';
import axios from "axios";
import { useAuth } from '@/contexts/AuthContext';
import { Bus, Booking } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Plus, Pencil, Trash2, Bus as BusIcon, Ticket, Users, DollarSign } from 'lucide-react';
import { toast } from 'sonner';

const busTypes = ['AC Sleeper', 'Non-AC Sleeper', 'AC Seater', 'Non-AC Seater', 'Volvo Multi-Axle'] as const;

type BusFormType = {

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
  busType: typeof busTypes[number];
  date: string;
};

const defaultBusForm: BusFormType = {

  name: '',
  operator: '',
  from: '',
  to: '',
  departureTime: '08:00',
  arrivalTime: '14:00',
  duration: '6h 00m',
  price: 50,
  totalSeats: 36,
  availableSeats: 36,
  bookedSeats: [],
  amenities: ['AC', 'Charging Port'],
  rating: 4.0,
  busType: 'AC Seater',
  date: new Date().toISOString().split('T')[0],
};

export default function AdminPanel() {
  const { isAdmin, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  const [buses, setBuses] = useState<Bus[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBus, setEditingBus] = useState<Bus | null>(null);
  const [busForm, setBusForm] = useState(defaultBusForm);

  // useEffect(() => {
  //   if (!isAuthenticated || !isAdmin) {
  //     navigate('/login');
  //     return;
  //   }

  //   loadData();
  // }, [isAuthenticated, isAdmin, navigate]);

  // const loadData = () => {
  //   setBuses(getBuses());
  //   setBookings(getBookings().sort((a, b) => 
  //     new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime()
  //   ));
  // };

//   useEffect(() => {
//   fetchBuses();
// }, []);

// const fetchBuses = async () => {
//   try {
//     const data = await getBuses();
//     setBuses(data);
//   } catch (error) {
//     console.error("Error fetching buses:", error);
//   }
// };

const loadData = () => {
 fetchBuses();
 fetchBookings();
}

useEffect(() => {
  loadData();
}, []);

// useEffect(() => {
//   fetchBookings();
//   fetchBuses();
// }, []);

const fetchBookings = async () => {
  const response = await axios.get("http://localhost:8082/api/bookings");
  setBookings(response.data);
};


const fetchBuses = async () => {
  const response = await axios.get("http://localhost:8082/api/buses");
  setBuses(response.data);
};


// const totalBookings = bookings.length;

// const totalPassengers = bookings.reduce(
// (sum, booking) => sum + (booking.numberOfSeats || 0),
// 0
// );

// const totalRevenue = bookings.reduce(
// (sum, booking) => sum + (booking.totalAmount || 0),
// 0
// );







  const handleOpenDialog = (bus?: Bus) => {
    if (bus) {
      setEditingBus(bus);
      setBusForm({
        ...bus,
        amenities: bus.amenities,
      });
    } else {
      setEditingBus(null);
      setBusForm(defaultBusForm);
    }
    setIsDialogOpen(true);
  };

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();

  //   if (!busForm.name || !busForm.from || !busForm.to) {
  //     toast.error('Please fill all required fields');
  //     return;
  //   }

  //   if (editingBus) {
  //     updateBus(editingBus.id, busForm);
  //     toast.success('Bus route updated successfully');
  //   } else {
  //     addBus(busForm);
  //     toast.success('Bus route added successfully');
  //   }

  //   setIsDialogOpen(false);
  //   loadData();
  // };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!busForm.name || !busForm.from || !busForm.to) {
    toast.error('Please fill all required fields');
    return;
  }

  try {
    if (editingBus) {
      await updateBus(editingBus.id, busForm);
      toast.success('Bus route updated successfully');
    } else {
      await addBus(busForm);
      toast.success('Bus route added successfully');
    }

   //await loadData();   // refresh list AFTER save
    await fetchBuses();
    setIsDialogOpen(false);

  } catch (error) {
    toast.error("Something went wrong");
    console.error(error);
  }
};

  const handleDelete = (busId: number) => {
    if (confirm('Are you sure you want to delete this bus route?')) {
      deleteBus(busId);
      toast.success('Bus route deleted');
     loadData();
  
    }
  };

  const updateFormField = (field: string, value: any) => {
    setBusForm(prev => ({ ...prev, [field]: value }));
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Stats
  // const totalRevenue = bookings
  //   .filter(b => b.status === 'confirmed')
  //   .reduce((sum, b) => sum + b.totalAmount, 0);
  // const totalBookings = bookings.filter(b => b.status === 'confirmed').length;
  // const totalBuses = buses.length;

//   const totalRevenue = bookings
//   .filter(b => b.status?.toLowerCase() === 'confirmed')
//   .reduce((sum, b) => sum + (b.totalAmount || 0), 0);

// const totalBookings = bookings
//   .filter(b => b.status?.toLowerCase() === 'confirmed')
//   .length;

 const totalBuses = buses.length;



const confirmedBookings = bookings.filter(
  b => b.status?.toLowerCase() === "confirmed"
);

const totalBookings = confirmedBookings.length;

const totalRevenue = confirmedBookings.reduce(
  (sum, b) => sum + (b.totalAmount || 0),
  0
);

const totalPassengers = confirmedBookings.reduce(
  (sum, b) => sum + (b.selectedSeats || 0),  // ← correct field use karo
  0
);

  return (
    //<Layout>
      <div>
      <div className="bg-background min-h-[calc(100vh-64px)] py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold text-foreground">Admin Panel</h1>
            <p className="text-muted-foreground">Manage buses, routes, and view bookings</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-card rounded-xl border border-border p-5 shadow-card">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <BusIcon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Buses</p>
                  <p className="text-2xl font-bold text-foreground">{totalBuses}</p>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-xl border border-border p-5 shadow-card">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                  <Ticket className="w-6 h-6 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Bookings</p>
                  <p className="text-2xl font-bold text-foreground">{totalBookings}</p>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-xl border border-border p-5 shadow-card">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Passengers</p>
                  <p className="text-2xl font-bold text-foreground">
                    {bookings.filter(b => b.status === 'confirmed').reduce((sum, b) => sum + b.selectedSeats.length, 0)}
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-xl border border-border p-5 shadow-card">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-warning-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold text-foreground">₹{totalRevenue}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="buses" className="space-y-6">
            <TabsList>
              <TabsTrigger value="buses">Bus Routes</TabsTrigger>
              <TabsTrigger value="bookings">All Bookings</TabsTrigger>
            </TabsList>

            {/* Buses Tab */}
            <TabsContent value="buses">
              <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
                <div className="p-4 border-b border-border flex items-center justify-between">
                  <h2 className="font-semibold text-foreground">Bus Routes</h2>
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button onClick={() => handleOpenDialog()} size="sm" className="gap-2">
                        <Plus className="w-4 h-4" />
                        Add Bus
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>{editingBus ? 'Edit Bus Route' : 'Add New Bus Route'}</DialogTitle>
                        <DialogDescription>
                          {editingBus ? 'Update the bus route details' : 'Fill in the details to add a new bus route'}
                        </DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Bus Name *</Label>
                            <Input
                              value={busForm.name}
                              onChange={(e) => updateFormField('name', e.target.value)}
                              placeholder="e.g., Royal Express"
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label>Operator</Label>
                            <Input
                              value={busForm.operator}
                              onChange={(e) => updateFormField('operator', e.target.value)}
                              placeholder="e.g., Royal Travels"
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label>From *</Label>
                            <Select value={busForm.from} onValueChange={(v) => updateFormField('from', v)}>
                              <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Select city" />
                              </SelectTrigger>
                              <SelectContent>
                                {popularCities.map(city => (
                                  <SelectItem key={city} value={city}>{city}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>To *</Label>
                            <Select value={busForm.to} onValueChange={(v) => updateFormField('to', v)}>
                              <SelectTrigger className="mt-1">
                                <SelectValue placeholder="Select city" />
                              </SelectTrigger>
                              <SelectContent>
                                {popularCities.map(city => (
                                  <SelectItem key={city} value={city}>{city}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Departure Time</Label>
                            <Input
                              type="time"
                              value={busForm.departureTime}
                              onChange={(e) => updateFormField('departureTime', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label>Arrival Time</Label>
                            <Input
                              type="time"
                              value={busForm.arrivalTime}
                              onChange={(e) => updateFormField('arrivalTime', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label>Duration</Label>
                            <Input
                              value={busForm.duration}
                              onChange={(e) => updateFormField('duration', e.target.value)}
                              placeholder="e.g., 4h 30m"
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label>Bus Type</Label>
                            <Select value={busForm.busType} onValueChange={(v) => updateFormField('busType', v)}>
                              <SelectTrigger className="mt-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {busTypes.map(type => (
                                  <SelectItem key={type} value={type}>{type}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Price (₹)</Label>
                            <Input
                              type="number"
                              value={busForm.price}
                              onChange={(e) => updateFormField('price', parseInt(e.target.value))}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label>Total Seats</Label>
                            <Input
                              type="number"
                              value={busForm.totalSeats}
                              onChange={(e) => {
                                const seats = parseInt(e.target.value);
                                updateFormField('totalSeats', seats);
                                updateFormField('availableSeats', seats);
                              }}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label>Date</Label>
                            <Input
                              type="date"
                              value={busForm.date}
                              onChange={(e) => updateFormField('date', e.target.value)}
                              className="mt-1"
                            />
                          </div>
                          <div>
                            <Label>Rating</Label>
                            <Input
                              type="number"
                              step="0.1"
                              min="1"
                              max="5"
                              value={busForm.rating}
                              onChange={(e) => updateFormField('rating', parseFloat(e.target.value))}
                              className="mt-1"
                            />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button type="submit">
                            {editingBus ? 'Update Bus' : 'Add Bus'}
                          </Button>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Bus Name</TableHead>
                        <TableHead>Route</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Seats</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {buses.map(bus => (
                        <TableRow key={bus.id}>
                          <TableCell>
                            <div>
                              <p className="font-medium">{bus.name}</p>
                              <p className="text-xs text-muted-foreground">{bus.operator}</p>
                            </div>
                          </TableCell>
                          <TableCell>{bus.from} → {bus.to}</TableCell>
                          <TableCell>{bus.departureTime} - {bus.arrivalTime}</TableCell>
                          <TableCell>
                            <span className="text-xs bg-secondary px-2 py-1 rounded">{bus.busType}</span>
                          </TableCell>
                          <TableCell>₹{bus.price}</TableCell>
                          <TableCell>{bus.availableSeats}/{bus.totalSeats}</TableCell>
                          <TableCell>{formatDate(bus.date)}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleOpenDialog(bus)}
                              >
                                <Pencil className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleDelete(bus.id)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </TabsContent>

            {/* Bookings Tab */}
            <TabsContent value="bookings">
              <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
                <div className="p-4 border-b border-border">
                  <h2 className="font-semibold text-foreground">All Bookings</h2>
                </div>

                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Booking ID</TableHead>
                        <TableHead>Passenger</TableHead>
                        <TableHead>Bus</TableHead>
                        <TableHead>Route</TableHead>
                        <TableHead>Seats</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Journey Date</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {bookings.map(booking => (
                        <TableRow key={booking.id}>
                          <TableCell className="font-mono text-sm">{booking.id}</TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{booking.passengerName}</p>
                              <p className="text-xs text-muted-foreground">{booking.passengerEmail}</p>
                            </div>
                          </TableCell>
                          <TableCell>{booking.busName}</TableCell>
                          <TableCell>{booking.from} → {booking.to}</TableCell>
                          <TableCell>{booking.selectedSeats.join(', ')}</TableCell>
                          <TableCell className="font-semibold">₹{booking.totalAmount}</TableCell>
                          <TableCell>{formatDate(booking.journeyDate)}</TableCell>
                          <TableCell>
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              booking.status === 'confirmed' 
                                ? 'bg-success/10 text-success'
                                : booking.status === 'cancelled'
                                ? 'bg-destructive/10 text-destructive'
                                : 'bg-warning/10 text-warning-foreground'
                            }`}>
                              {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div> //</Layout>
  );
}
























































































// import { useEffect, useState } from 'react';
// import { Layout } from '@/components/Layout';
// import { getBuses, addBus, updateBus, deleteBus } from '@/services/busService';
// import { Bus, Booking } from '@/types';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import {
//   Dialog,
//   DialogContent,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from '@/components/ui/dialog';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from '@/components/ui/table';
// import { Plus, Pencil, Trash2 } from 'lucide-react';
// import { toast } from 'sonner';

// const busTypes = ['AC Sleeper', 'Non-AC Sleeper', 'AC Seater', 'Non-AC Seater'] as const;

// const popularCities = [
//   "Mumbai",
//   "Delhi",
//   "Pune",
//   "Bangalore",
//   "Hyderabad",
//   "Ahmedabad"
// ];

// type BusFormType = Omit<Bus, "id">;

// const defaultBusForm: BusFormType = {
//   name: '',
//   operator: '',
//   from: '',
//   to: '',
//   departureTime: '08:00',
//   arrivalTime: '14:00',
//   duration: '6h',
//   price: 0,
//   totalSeats: 36,
//   availableSeats: 36,
//   bookedSeats: [],
//   amenities: [],
//   rating: 4,
//   busType: 'AC Seater',
//   date: new Date().toISOString().split('T')[0],
// };

// export default function AdminPanel() {

//   const [buses, setBuses] = useState<Bus[]>([]);
//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [editingBus, setEditingBus] = useState<Bus | null>(null);
//   const [busForm, setBusForm] = useState<BusFormType>(defaultBusForm);

//   useEffect(() => {
//     fetchBuses();
//   }, []);

//   const fetchBuses = async () => {
//     try {
//       const data = await getBuses();
//       setBuses(data);
//     } catch (error) {
//       toast.error("Failed to fetch buses");
//     }
//   };

//   const handleOpenDialog = (bus?: Bus) => {
//     if (bus) {
//       setEditingBus(bus);
//       const { id, ...rest } = bus;
//       setBusForm(rest);
//     } else {
//       setEditingBus(null);
//       setBusForm(defaultBusForm);
//     }
//     setIsDialogOpen(true);
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!busForm.name || !busForm.from || !busForm.to) {
//       toast.error("Please fill required fields");
//       return;
//     }

//     try {
//       if (editingBus) {
//         await updateBus(editingBus.id, busForm);
//         toast.success("Bus updated");
//       } else {
//         await addBus(busForm);
//         toast.success("Bus added");
//       }

//       setIsDialogOpen(false);
//       fetchBuses();
//     } catch {
//       toast.error("Operation failed");
//     }
//   };

//   const handleDelete = async (id: number) => {
//     if (!confirm("Are you sure?")) return;

//     try {
//       await deleteBus(id);
//       toast.success("Bus deleted");
//       fetchBuses();
//     } catch {
//       toast.error("Delete failed");
//     }
//   };

//   const updateField = (field: keyof BusFormType, value: any) => {
//     setBusForm(prev => ({ ...prev, [field]: value }));
//   };

//   return (
//     <Layout>
//       <div className="container mx-auto py-8">

//         <div className="flex justify-between items-center mb-6">
//           <h1 className="text-2xl font-bold">Admin Panel</h1>

//           <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//             <DialogTrigger asChild>
//               <Button onClick={() => handleOpenDialog()}>
//                 <Plus className="w-4 h-4 mr-2" /> Add Bus
//               </Button>
//             </DialogTrigger>

//             <DialogContent className="max-w-xl">
//               <DialogHeader>
//                 <DialogTitle>
//                   {editingBus ? "Edit Bus" : "Add Bus"}
//                 </DialogTitle>
//               </DialogHeader>

//               <form onSubmit={handleSubmit} className="space-y-4">

//                 <Input
//                   placeholder="Bus Name"
//                   value={busForm.name}
//                   onChange={(e) => updateField("name", e.target.value)}
//                 />

//                 <Input
//                   placeholder="Operator"
//                   value={busForm.operator}
//                   onChange={(e) => updateField("operator", e.target.value)}
//                 />

//                 <Select value={busForm.from} onValueChange={(v) => updateField("from", v)}>
//                   <SelectTrigger>
//                     <SelectValue placeholder="From" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {popularCities.map(city => (
//                       <SelectItem key={city} value={city}>{city}</SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>

//                 <Select value={busForm.to} onValueChange={(v) => updateField("to", v)}>
//                   <SelectTrigger>
//                     <SelectValue placeholder="To" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     {popularCities.map(city => (
//                       <SelectItem key={city} value={city}>{city}</SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>

//                 <Input
//                   type="number"
//                   placeholder="Price"
//                   value={busForm.price}
//                   onChange={(e) => updateField("price", Number(e.target.value))}
//                 />

//                 <DialogFooter>
//                   <Button type="submit">
//                     {editingBus ? "Update" : "Add"}
//                   </Button>
//                 </DialogFooter>

//               </form>
//             </DialogContent>
//           </Dialog>
//         </div>

//         <Table>
//           <TableHeader>
//             <TableRow>
//               <TableHead>Name</TableHead>
//               <TableHead>Route</TableHead>
//               <TableHead>Price</TableHead>
//               <TableHead className="text-right">Actions</TableHead>
//             </TableRow>
//           </TableHeader>

//           <TableBody>
//             {buses.map(bus => (
//               <TableRow key={bus.id}>
//                 <TableCell>{bus.name}</TableCell>
//                 <TableCell>{bus.from} → {bus.to}</TableCell>
//                 <TableCell>${bus.price}</TableCell>
//                 <TableCell className="text-right space-x-2">
//                   <Button size="icon" variant="ghost" onClick={() => handleOpenDialog(bus)}>
//                     <Pencil className="w-4 h-4" />
//                   </Button>
//                   <Button size="icon" variant="ghost" onClick={() => handleDelete(bus.id)}>
//                     <Trash2 className="w-4 h-4 text-red-500" />
//                   </Button>
//                 </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>

//       </div>
//     </Layout>
//   );
// }

// --------------------------------------------------------------


// import { useEffect, useState } from "react";
// import { Layout } from "@/components/Layout";
// import {
//   getBuses,
//   addBus,
//   updateBus,
//   deleteBus,
//   Bus,
// } from "@/services/busService";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// export default function AdminPanel() {
//   const [buses, setBuses] = useState<Bus[]>([]);
//   const [editingBus, setEditingBus] = useState<Bus | null>(null);

//   const [form, setForm] = useState<Bus>({
//     name: "",
//     operator: "",
//     from: "",
//     to: "",
//     departureTime: "",
//     arrivalTime: "",
//     duration: "",
//     price: 0,
//     totalSeats: 0,
//     availableSeats: 0,
//     amenities: [],
//     rating: 0,
//     busType: "",
//     date: "",
//   });

//   // 🔹 Load buses
//   const loadBuses = async () => {
//     const data = await getBuses();
//     setBuses(data);
//   };

//   useEffect(() => {
//     loadBuses();
//   }, []);

//   // 🔹 Handle input
//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;

//     if (name === "amenities") {
//       setForm({ ...form, amenities: value.split(",") });
//     } else {
//       setForm({ ...form, [name]: value });
//     }
//   };

//   // 🔹 Submit
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (editingBus) {
//       await updateBus(editingBus.id!, form);
//       setEditingBus(null);
//     } else {
//       await addBus(form);
//     }

//     setForm({
//       name: "",
//       operator: "",
//       from: "",
//       to: "",
//       departureTime: "",
//       arrivalTime: "",
//       duration: "",
//       price: 0,
//       totalSeats: 0,
//       availableSeats: 0,
//       amenities: [],
//       rating: 0,
//       busType: "",
//       date: "",
//     });

//     loadBuses();
//   };

//   // 🔹 Edit
//   const handleEdit = (bus: Bus) => {
//     setEditingBus(bus);
//     setForm(bus);
//   };

//   // 🔹 Delete
//   const handleDelete = async (id?: number) => {
//     if (!id) return;
//     await deleteBus(id);
//     loadBuses();
//   };

//   return (
//     <div>
//       <div className="max-w-6xl mx-auto p-6">
//         <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

//         {/* 🚌 Add / Edit Form */}
//         <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 mb-8">
//           <div>
//             <Label>Bus Name</Label>
//             <Input name="name" value={form.name} onChange={handleChange} />
//           </div>

//           <div>
//             <Label>Operator</Label>
//             <Input name="operator" value={form.operator} onChange={handleChange} />
//           </div>

//           <div>
//             <Label>From</Label>
//             <Input name="from" value={form.from} onChange={handleChange} />
//           </div>

//           <div>
//             <Label>To</Label>
//             <Input name="to" value={form.to} onChange={handleChange} />
//           </div>

//           <div>
//             <Label>Departure Time</Label>
//             <Input name="departureTime" value={form.departureTime} onChange={handleChange} />
//           </div>

//           <div>
//             <Label>Arrival Time</Label>
//             <Input name="arrivalTime" value={form.arrivalTime} onChange={handleChange} />
//           </div>

//           <div>
//             <Label>Duration</Label>
//             <Input name="duration" value={form.duration} onChange={handleChange} />
//           </div>

//           <div>
//             <Label>Price</Label>
//             <Input type="number" name="price" value={form.price} onChange={handleChange} />
//           </div>

//           <div>
//             <Label>Total Seats</Label>
//             <Input type="number" name="totalSeats" value={form.totalSeats} onChange={handleChange} />
//           </div>

//           <div>
//             <Label>Available Seats</Label>
//             <Input type="number" name="availableSeats" value={form.availableSeats} onChange={handleChange} />
//           </div>

//           <div>
//             <Label>Amenities (comma separated)</Label>
//             <Input name="amenities" onChange={handleChange} />
//           </div>

//           <div>
//             <Label>Rating</Label>
//             <Input type="number" step="0.1" name="rating" value={form.rating} onChange={handleChange} />
//           </div>

//           <div>
//             <Label>Bus Type</Label>
//             <Input name="busType" value={form.busType} onChange={handleChange} />
//           </div>

//           <div>
//             <Label>Date</Label>
//             <Input type="date" name="date" value={form.date} onChange={handleChange} />
//           </div>

//           <div className="col-span-2">
//             <Button className="w-full">
//               {editingBus ? "Update Bus" : "Add Bus"}
//             </Button>
//           </div>
//         </form>

//         {/* 📋 Bus Table */}
//         <table className="w-full border">
//           <thead className="bg-gray-200">
//             <tr>
//               <th>Name</th>
//               <th>Route</th>
//               <th>Time</th>
//               <th>Seats</th>
//               <th>Price</th>
//               <th>Actions</th>
//             </tr>
//           </thead>

//           <tbody>
//             {buses.map((bus) => (
//               <tr key={bus.id} className="text-center border-t">
//                 <td>{bus.name}</td>
//                 <td>{bus.from} → {bus.to}</td>
//                 <td>{bus.departureTime} - {bus.arrivalTime}</td>
//                 <td>{bus.availableSeats}/{bus.totalSeats}</td>
//                 <td>₹{bus.price}</td>
//                 <td className="space-x-2">
//                   <Button onClick={() => handleEdit(bus)}>Edit</Button>
//                   <Button variant="destructive" onClick={() => handleDelete(bus.id)}>
//                     Delete
//                   </Button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>


      
//     </div>
//   );
// }

//---------------------------------------------------------------







// import { useEffect, useState } from 'react';
// import { Layout } from '@/components/Layout';
// import { getBuses, addBus, updateBus, deleteBus, Bus } from '@/services/busService';
// import { getAllBookings, cancelBooking } from '@/services/bookingService';
// import {Booking} from '@/types';
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { toast } from 'sonner';

// export default function AdminPanel() {
//   const [buses, setBuses] = useState<Bus[]>([]);
//   const [bookings, setBookings] = useState<Booking[]>([]);

//   const [editingBus, setEditingBus] = useState<Bus | null>(null);
//   const [form, setForm] = useState<Bus>({
//     name: "",
//     operator: "",
//     from: "",
//     to: "",
//     departureTime: "",
//     arrivalTime: "",
//     duration: "",
//     price: 0,
//     totalSeats: 0,
//     availableSeats: 0,
//     amenities: [],
//     rating: 0,
//     busType: "",
//     date: "",
//   });

//   /** Load buses */
//   const loadBuses = async () => {
//     try {
//       const data = await getBuses();
//       setBuses(data);
//     } catch {
//       toast.error("Failed to fetch buses");
//     }
//   };

//   /** Load bookings */
//   const loadBookings = async () => {
//     try {
//       const data = await getAllBookings();
//       setBookings(data);
//     } catch {
//       toast.error("Failed to fetch bookings");
//     }
//   };

//   useEffect(() => {
//     loadBuses();
//     loadBookings();
//   }, []);

//   /** Handle input change */
//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     if (name === "amenities") {
//       setForm({ ...form, amenities: value.split(",") });
//     } else {
//       setForm({ ...form, [name]: value });
//     }
//   };

//   /** Submit bus form */
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       if (editingBus) {
//         await updateBus(editingBus.id!, form);
//         toast.success("Bus updated");
//         setEditingBus(null);
//       } else {
//         await addBus(form);
//         toast.success("Bus added");
//       }
//       setForm({
//         name: "",
//         operator: "",
//         from: "",
//         to: "",
//         departureTime: "",
//         arrivalTime: "",
//         duration: "",
//         price: 0,
//         totalSeats: 0,
//         availableSeats: 0,
//         amenities: [],
//         rating: 0,
//         busType: "",
//         date: "",
//       });
//       loadBuses();
//     } catch {
//       toast.error("Operation failed");
//     }
//   };

//   /** Edit bus */
//   const handleEdit = (bus: Bus) => {
//     setEditingBus(bus);
//     setForm(bus);
//   };

//   /** Delete bus */
//   const handleDelete = async (id?: number) => {
//     if (!id) return;
//     if (!confirm("Are you sure you want to delete this bus?")) return;
//     try {
//       await deleteBus(id);
//       toast.success("Bus deleted");
//       loadBuses();
//     } catch {
//       toast.error("Delete failed");
//     }
//   };

//   /** Cancel booking */
//   const handleCancelBooking = async (id?: number) => {
//     if (!id) return;
//     if (!confirm("Cancel this booking?")) return;
//     try {
//       await cancelBooking(id);
//       toast.success("Booking cancelled");
//       loadBookings();
//     } catch {
//       toast.error("Failed to cancel booking");
//     }
//   };

//   return (
//     <div>
//       <div className="max-w-6xl mx-auto p-6">
//         <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

//         {/* 🚌 Add / Edit Form */}
//         <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 mb-8">
//           {/* ... Existing form inputs for Bus Name, Operator, From, To, etc. */}
//           <div>
//             <Label>Bus Name</Label>
//             <Input name="name" value={form.name} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Operator</Label>
//             <Input name="operator" value={form.operator} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>From</Label>
//             <Input name="from" value={form.from} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>To</Label>
//             <Input name="to" value={form.to} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Departure Time</Label>
//             <Input name="departureTime" value={form.departureTime} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Arrival Time</Label>
//             <Input name="arrivalTime" value={form.arrivalTime} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Duration</Label>
//             <Input name="duration" value={form.duration} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Price</Label>
//             <Input type="number" name="price" value={form.price} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Total Seats</Label>
//             <Input type="number" name="totalSeats" value={form.totalSeats} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Available Seats</Label>
//             <Input type="number" name="availableSeats" value={form.availableSeats} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Amenities (comma separated)</Label>
//             <Input name="amenities" value={form.amenities.join(",")} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Rating</Label>
//             <Input type="number" step="0.1" name="rating" value={form.rating} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Bus Type</Label>
//             <Input name="busType" value={form.busType} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Date</Label>
//             <Input type="date" name="date" value={form.date} onChange={handleChange} />
//           </div>
//           <div className="col-span-2">
//             <Button className="w-full">{editingBus ? "Update Bus" : "Add Bus"}</Button>
//           </div>
//         </form>

//         {/* 📋 Bus Table */}
//         <table className="w-full border mb-8">
//           <thead className="bg-gray-200">
//             <tr>
//               <th>Name</th>
//               <th>Route</th>
//               <th>Time</th>
//               <th>Seats</th>
//               <th>Price</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {buses.map((bus) => (
//               <tr key={bus.id} className="text-center border-t">
//                 <td>{bus.name}</td>
//                 <td>{bus.from} → {bus.to}</td>
//                 <td>{bus.departureTime} - {bus.arrivalTime}</td>
//                 <td>{bus.availableSeats}/{bus.totalSeats}</td>
//                 <td>₹{bus.price}</td>
//                 <td className="space-x-2">
//                   <Button onClick={() => handleEdit(bus)}>Edit</Button>
//                   <Button variant="destructive" onClick={() => handleDelete(bus.id)}>Delete</Button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {/* 📝 Bookings Table */}
//         <h2 className="text-2xl font-bold mb-4">Bookings</h2>
//         {bookings.length === 0 ? (
//           <p>No bookings yet.</p>
//         ) : (
//           <table className="w-full border">
//             <thead className="bg-gray-200">
//               <tr>
//                 <th>User</th>
//                 <th>Bus</th>
//                 <th>Seats Booked</th>
//                 <th>Date</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {bookings.map((b) => (
//                 <tr key={b.id} className="text-center border-t">
//                   <td>{b.userName}</td>
//                   <td>{b.busName}</td>
//                   <td>{b.seats}</td>
//                   <td>{b.date}</td>
//                   <td>
//                     <Button variant="destructive" onClick={() => handleCancelBooking(b.id)}>Cancel</Button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>//</Layout>
//   );
// }












































//ye hai chalne wala code
//-----------------------------------------------------------

// import { useEffect, useState } from "react";
// import { Layout } from "@/components/Layout";
// import { getBuses, addBus, updateBus, deleteBus, Bus } from "@/services/busService";
// import { getAllBookings, cancelBooking } from "@/services/bookingService";
// import { Booking } from "@/types";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { toast } from "sonner";

// export default function AdminPanel() {
//   const [buses, setBuses] = useState<Bus[]>([]);
//   const [bookings, setBookings] = useState<Booking[]>([]);

//   const [editingBus, setEditingBus] = useState<Bus | null>(null);
//   const [form, setForm] = useState<Bus>({
//     name: "",
//     operator: "",
//     from: "",
//     to: "",
//     departureTime: "",
//     arrivalTime: "",
//     duration: "",
//     price: 0,
//     totalSeats: 0,
//     availableSeats: 0,
//     amenities: [],
//     rating: 0,
//     busType: "",
//     date: "",
//   });

//   // 🔹 Load buses from backend
//   const loadBuses = async () => {
//     try {
//       const data = await getBuses();
//       setBuses(data);
//     } catch {
//       toast.error("Failed to fetch buses");
//     }
//   };

//   // 🔹 Load bookings from backend
//   const loadBookings = async () => {
//     try {
//       const response = await getAllBookings(); // axios response
//       setBookings(response.data);             // use .data for Booking[]
//     } catch {
//       toast.error("Failed to fetch bookings");
//     }
//   };

//   useEffect(() => {
//     loadBuses();
//     loadBookings();
//   }, []);

//   // 🔹 Handle bus input change
//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     if (name === "amenities") {
//       setForm({ ...form, amenities: value.split(",") });
//     } else if (name === "price" || name === "totalSeats" || name === "availableSeats" || name === "rating") {
//       setForm({ ...form, [name]: Number(value) });
//     } else {
//       setForm({ ...form, [name]: value });
//     }
//   };

//   // 🔹 Add or Update bus
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       if (editingBus) {
//         await updateBus(editingBus.id!, form);
//         toast.success("Bus updated");
//         setEditingBus(null);
//       } else {
//         await addBus(form);
//         toast.success("Bus added");
//       }
//       setForm({
//         name: "",
//         operator: "",
//         from: "",
//         to: "",
//         departureTime: "",
//         arrivalTime: "",
//         duration: "",
//         price: 0,
//         totalSeats: 0,
//         availableSeats: 0,
//         amenities: [],
//         rating: 0,
//         busType: "",
//         date: "",
//       });
//       loadBuses();
//     } catch {
//       toast.error("Operation failed");
//     }
//   };

//   // 🔹 Edit bus
//   const handleEdit = (bus: Bus) => {
//     setEditingBus(bus);
//     setForm(bus);
//   };

//   // 🔹 Delete bus
//   const handleDelete = async (id?: number) => {
//     if (!id) return;
//     if (!confirm("Are you sure you want to delete this bus?")) return;
//     try {
//       await deleteBus(id);
//       toast.success("Bus deleted");
//       loadBuses();
//     } catch {
//       toast.error("Delete failed");
//     }
//   };

//   // 🔹 Cancel booking
//   const handleCancelBooking = async (id?: number) => {
//     if (!id) return;
//     if (!confirm("Cancel this booking?")) return;
//     try {
//       await cancelBooking(id);
//       toast.success("Booking cancelled");
//       loadBookings();
//     } catch {
//       toast.error("Failed to cancel booking");
//     }
//   };

//   return (
//     <div>
//       <div className="max-w-6xl mx-auto p-6">
//         <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

//         {/* 🚌 Add / Edit Bus Form */}
//         <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 mb-8">
//           <div>
//             <Label>Bus Name</Label>
//             <Input name="name" value={form.name} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Operator</Label>
//             <Input name="operator" value={form.operator} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>From</Label>
//             <Input name="from" value={form.from} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>To</Label>
//             <Input name="to" value={form.to} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Departure Time</Label>
//             <Input name="departureTime" value={form.departureTime} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Arrival Time</Label>
//             <Input name="arrivalTime" value={form.arrivalTime} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Duration</Label>
//             <Input name="duration" value={form.duration} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Price</Label>
//             <Input type="number" name="price" value={form.price} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Total Seats</Label>
//             <Input type="number" name="totalSeats" value={form.totalSeats} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Available Seats</Label>
//             <Input type="number" name="availableSeats" value={form.availableSeats} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Amenities (comma separated)</Label>
//             <Input name="amenities" value={form.amenities.join(",")} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Rating</Label>
//             <Input type="number" step="0.1" name="rating" value={form.rating} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Bus Type</Label>
//             <Input name="busType" value={form.busType} onChange={handleChange} />
//           </div>
//           <div>
//             <Label>Date</Label>
//             <Input type="date" name="date" value={form.date} onChange={handleChange} />
//           </div>
//           <div className="col-span-2">
//             <Button className="w-full">{editingBus ? "Update Bus" : "Add Bus"}</Button>
//           </div>
//         </form>

//         {/* 📋 Bus Table */}
//         <table className="w-full border mb-8">
//           <thead className="bg-gray-200">
//             <tr>
//               <th>Name</th>
//               <th>Route</th>
//               <th>Time</th>
//               <th>Seats</th>
//               <th>Price</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {buses.map((bus) => (
//               <tr key={bus.id} className="text-center border-t">
//                 <td>{bus.name}</td>
//                 <td>{bus.from} → {bus.to}</td>
//                 <td>{bus.departureTime} - {bus.arrivalTime}</td>
//                 <td>{bus.availableSeats}/{bus.totalSeats}</td>
//                 <td>₹{bus.price}</td>
//                 <td className="space-x-2">
//                   <Button onClick={() => handleEdit(bus)}>Edit</Button>
//                   <Button variant="destructive" onClick={() => handleDelete(bus.id)}>Delete</Button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {/* 📝 Bookings Table */}
//         <h2 className="text-2xl font-bold mb-4">Bookings</h2>
//         {bookings?.length === 0 ? (
//           <p>No bookings yet.</p>
//         ) : (
//           <table className="w-full border">
//             <thead className="bg-gray-200">
//               <tr>
//                 <th>User ID</th>
//                 <th>Bus ID</th>
//                 <th>Seats Booked</th>
//                 <th>Date</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {bookings?.map((b) => (
//                 <tr key={b.id} className="text-center border-t">
//                   <td>{b.userId}</td>
//                   <td>{b.busId}</td>
//                   <td>{b.selectedSeats.length}</td>
                  
//                   <td>
//                     <Button variant="destructive" onClick={() => handleCancelBooking(b.id)}>Cancel</Button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// }


//----------------------------------------------------



















































