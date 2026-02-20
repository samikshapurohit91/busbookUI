import { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { getBusById} from '@/services/busService';
import {createBooking} from '@/services/bookingService'
import { useAuth } from '@/contexts/AuthContext';
import { Bus } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Clock, MapPin, User, Mail, Phone, Shield, CreditCard } from 'lucide-react';
import { toast } from 'sonner';

export default function BookingPage() {
  const { busId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [bus, setBus] = useState<Bus | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const date = searchParams.get('date') || '';
  const seats = searchParams.get('seats')?.split(',') || [];

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

  //   if (busId) {
  //     const busData = getBusById(busId);
  //     if (busData) {
  //       setBus(busData);
  //     }
  //   }

  //   if (user) {
  //     setFormData({
  //       name: user.name,
  //       email: user.email,
  //       phone: user.phone,
  //     });
  //   }
  // }, [busId, user, isAuthenticated, navigate]);


    const fetchBus = async () => {
    if (!busId) return;
    try {
      const busData = await getBusById(Number(busId)); // backend fetch
      setBus({
        ...busData,
        bookedSeats: busData.bookedSeats || [], // ensure bookedSeats exists
      });
    } catch (err) {
      console.error("Error fetching bus:", err);
    }
  };

  fetchBus();

  if (user) {
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
    });
  }
}, [busId, user, isAuthenticated]);


  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Passenger name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm() || !bus || !user) return;

    setIsLoading(true);

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 1500));

    const booking = await createBooking({
      
      busId: bus.id,
      userId: user.id,
      passengerName: formData.name,
      passengerEmail: formData.email,
      passengerPhone: formData.phone || "",
      selectedSeats: seats,
      totalAmount: seats.length * bus.price,
      journeyDate: date,
      fromLocation: bus.from ,
      toLocation: bus.to ,
      busName: bus.name,
      departureTime: bus.departureTime,
    });
    console.log("booking response:" ,booking);

    setIsLoading(false);
    toast.success('Booking confirmed!');
    navigate(`/confirmation/${booking.id}`);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (!bus) {
    return (
      <div>
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-muted-foreground">Loading booking details...</p>
        </div>
      </div>
    );
  }

  const totalAmount = seats.length * bus.price;

  return (
    <div>
      <div className="bg-background min-h-[calc(100vh-64px)]">
        <div className="container mx-auto px-4 py-6">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to seat selection
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Passenger Details Form */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-xl border border-border p-6 shadow-card">
                <h1 className="font-display text-2xl font-bold text-foreground mb-6">
                  Passenger Details
                </h1>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium">Full Name (as per ID)</Label>
                    <div className="relative mt-1.5">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="Enter passenger name"
                        value={formData.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        className={`pl-10 h-12 ${errors.name ? 'border-destructive' : ''}`}
                      />
                    </div>
                    {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                    <div className="relative mt-1.5">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        className={`pl-10 h-12 ${errors.email ? 'border-destructive' : ''}`}
                      />
                    </div>
                    {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                    <p className="text-xs text-muted-foreground mt-1">Booking confirmation will be sent to this email</p>
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-sm font-medium">Phone Number</Label>
                    <div className="relative mt-1.5">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="1234567890"
                        value={formData.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        className={`pl-10 h-12 ${errors.phone ? 'border-destructive' : ''}`}
                      />
                    </div>
                    {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
                  </div>

                  {/* Security Notice */}
                  <div className="flex items-start gap-3 p-4 bg-success/10 rounded-lg border border-success/20">
                    <Shield className="w-5 h-5 text-success mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Secure Booking</p>
                      <p className="text-xs text-muted-foreground">
                        Your personal information is encrypted and secure. We never share your data with third parties.
                      </p>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-12 shadow-primary gap-2"
                  >
                    <CreditCard className="w-5 h-5" />
                    {isLoading ? 'Processing payment...' : `Pay ₹${totalAmount} & Confirm Booking`}
                  </Button>
                </form>
              </div>
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-xl border border-border p-6 shadow-card sticky top-24">
                <h2 className="font-display text-lg font-semibold text-foreground mb-4">
                  Journey Details
                </h2>

                {/* Bus Info */}
                <div className="mb-6">
                  <p className="font-semibold text-foreground">{bus.name}</p>
                  <p className="text-sm text-muted-foreground">{bus.busType}</p>
                </div>

                {/* Route */}
                <div className="flex items-center gap-4 py-4 border-y border-border mb-4">
                  <div>
                    <p className="text-lg font-bold text-foreground">{bus.departureTime}</p>
                    <p className="text-sm text-muted-foreground">{bus.from}</p>
                  </div>
                  <div className="flex-1 flex items-center">
                    <div className="h-0.5 flex-1 bg-gradient-to-r from-primary to-accent rounded-full" />
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-foreground">{bus.arrivalTime}</p>
                    <p className="text-sm text-muted-foreground">{bus.to}</p>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium text-foreground">{formatDate(date)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Seats</span>
                    <span className="font-medium text-foreground">{seats.join(', ')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Passengers</span>
                    <span className="font-medium text-foreground">{seats.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price per seat</span>
                    <span className="font-medium text-foreground">₹{bus.price}</span>
                  </div>
                </div>

                <div className="border-t border-border pt-4 flex justify-between">
                  <span className="font-semibold text-foreground">Total Amount</span>
                  <span className="text-2xl font-bold text-primary">₹{totalAmount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
