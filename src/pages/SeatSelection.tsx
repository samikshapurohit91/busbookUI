import { useEffect, useState } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { SeatLayout } from '@/components/SeatLayout';
import { getBusById } from '@/services/busService';
import { useAuth } from '@/contexts/AuthContext';
import { Bus } from '@/types';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Clock, MapPin, Star, Wifi, Wind, Users } from 'lucide-react';
import { toast } from 'sonner';

export default function SeatSelection() {
  const { busId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [bus, setBus] = useState<Bus | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const date = searchParams.get('date') || new Date().toISOString().split('T')[0];

  // useEffect(() => {
  //   if (busId) {
  //     const busData = getBusById(busId);
  //     if (busData) {
  //       setBus(busData);
  //     }
  //   }
  // }, [busId]);


  useEffect(() => {
  const fetchBus = async () => {
    if (!busId) return;

    try {
      const busData = await getBusById(Number(busId)); // backend se fetch
      setBus({
        ...busData,
        bookedSeats: busData.bookedSeats || [], // ensure bookedSeats

        
      });
    } catch (err) {
      console.error("Error fetching bus:", err);
    }
  };

  fetchBus();
}, [busId]);

  const handleSeatClick = (seatId: string) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(prev => prev.filter(s => s !== seatId));
    } else {
      if (selectedSeats.length >= 6) {
        toast.error('Maximum 6 seats can be selected at once');
        return;
      }
      setSelectedSeats(prev => [...prev, seatId]);
    }
  };

  const handleProceed = () => {
    if (!isAuthenticated) {
      toast.error('Please login to continue', {
        description: 'You need to be logged in to book tickets.',
        action: {
          label: 'Login' ,
          onClick: () => navigate('/login'),
        },
      });
      return;
    }

    if (selectedSeats.length === 0) {
      toast.error('Please select at least one seat');
      return;
    }

    navigate(`/booking/${busId}?date=${date}&seats=${selectedSeats.join(',')}`);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  if (!bus) {
    return (
      <div>
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-muted-foreground">Loading bus details...</p>
        </div>
      </div>
    );
  }

  const totalAmount = selectedSeats.length * bus.price;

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
            Back to bus list
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Bus Info & Seat Layout */}
            <div className="lg:col-span-2 space-y-6">
              {/* Bus Info Card */}
              <div className="bg-card rounded-xl border border-border p-6 shadow-card">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h1 className="font-display text-2xl font-bold text-foreground">{bus.name}</h1>
                    <p className="text-muted-foreground">{bus.operator} • {bus.busType}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-warning fill-warning" />
                    <span className="font-semibold text-lg">{bus.rating}</span>
                  </div>
                </div>

                {/* Route Info */}
                <div className="flex items-center gap-4 py-4 border-t border-border">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-foreground">{bus.departureTime}</p>
                    <p className="text-sm text-muted-foreground">{bus.from}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(date)}</p>
                  </div>
                  <div className="flex-1 flex items-center gap-2">
                    <div className="h-0.5 flex-1 bg-gradient-to-r from-primary to-accent rounded-full" />
                    <div className="flex items-center gap-1 text-sm text-muted-foreground bg-secondary px-3 py-1.5 rounded-full">
                      <Clock className="w-4 h-4" />
                      {bus.duration}
                    </div>
                    <div className="h-0.5 flex-1 bg-gradient-to-r from-accent to-primary rounded-full" />
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-foreground">{bus.arrivalTime}</p>
                    <p className="text-sm text-muted-foreground">{bus.to}</p>
                  </div>
                </div>

                {/* Amenities */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                  {bus.amenities.map(amenity => (
                    <span key={amenity} className="text-xs bg-secondary px-3 py-1.5 rounded-full text-muted-foreground">
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

              {/* Seat Selection */}
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                  Select Your Seats
                </h2>
                <SeatLayout
                  totalSeats={bus.totalSeats}
                  bookedSeats={bus.bookedSeats}
                  selectedSeats={selectedSeats}
                  onSeatClick={handleSeatClick}
                  busType={bus.busType}
                />
              </div>
            </div>

            {/* Booking Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card rounded-xl border border-border p-6 shadow-card sticky top-24">
                <h2 className="font-display text-lg font-semibold text-foreground mb-4">
                  Booking Summary
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Selected Seats</span>
                    <span className="font-medium text-foreground">
                      {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price per seat</span>
                    <span className="font-medium text-foreground">₹{bus.price}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Number of seats</span>
                    <span className="font-medium text-foreground">{selectedSeats.length}</span>
                  </div>
                  <div className="border-t border-border pt-4 flex justify-between">
                    <span className="font-semibold text-foreground">Total Amount</span>
                    <span className="text-2xl font-bold text-primary">₹{totalAmount}</span>
                  </div>
                </div>

                <Button
                  onClick={handleProceed}
                  disabled={selectedSeats.length === 0}
                  className="w-full h-12 shadow-primary"
                >
                  {selectedSeats.length > 0
                    ? `Proceed to Book (${selectedSeats.length} seat${selectedSeats.length > 1 ? 's' : ''})`
                    : 'Select seats to continue'
                  }
                </Button>

                {!isAuthenticated && (
                  <p className="text-xs text-muted-foreground text-center mt-3">
                    You'll need to login to complete the booking
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}





