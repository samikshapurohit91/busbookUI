import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { getBookingsByUser, cancelBooking } from '@/services/bookingService';
import { useAuth } from '@/contexts/AuthContext';
import { Booking } from '@/types';
import { Button } from '@/components/ui/button';
import { Ticket, Calendar, MapPin, ArrowRight, XCircle, CheckCircle2, Clock } from 'lucide-react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export default function MyBookings() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<Booking[]>([]);

  // useEffect(() => {
  //   if (!isAuthenticated) {
  //     navigate('/login');
  //     return;
  //   }

  //   if (user) {
  //     const userBookings = getBookingsByUser(user.id);
  //     setBookings(userBookings.sort((a, b) => 
  //       new Date(b.bookingDate).getTime() - new Date(a.bookingDate).getTime()
  //     ));
  //   }
  // }, [user, isAuthenticated, navigate]);

  // const handleCancel = (bookingId: string) => {
  //   const success = cancelBooking(bookingId);
  //   if (success) {
  //     toast.success('Booking cancelled successfully');
  //     setBookings(prev => 
  //       prev.map(b => b.id === bookingId ? { ...b, status: 'cancelled' as const } : b)
  //     );
  //   } else {
  //     toast.error('Failed to cancel booking');
  //   }
  // };


  useEffect(() => {
  if (!isAuthenticated) {
    navigate('/login');
    return;
  }

  if (user?.id) {
    fetchBookings();
  }
}, [user, isAuthenticated, navigate]);

const fetchBookings = async () => {
  try {
    const data = await getBookingsByUser(user.id);
    setBookings(
      data.sort(
        (a: Booking, b: Booking) =>
          new Date(b.bookingDate).getTime() -
          new Date(a.bookingDate).getTime()
      )
    );
  } catch (error) {
    toast.error("Failed to fetch bookings");
  }
};

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getStatusColor = (status: Booking['status']) => {
    switch (status) {
      case 'confirmed':
        return 'bg-success/10 text-success';
      case 'cancelled':
        return 'bg-destructive/10 text-destructive';
      case 'pending':
        return 'bg-warning/10 text-warning-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status: Booking['status']) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle2 className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      case 'pending':
        return <Clock className="w-4 h-4" />;
      default:
        return null;
    }
  };


  const handleCancel = async (bookingId: number) => {
  try {
    await cancelBooking(bookingId);
    toast.success('Booking cancelled successfully');
    fetchBookings(); // reload from backend
  } catch {
    toast.error('Failed to cancel booking');
  }
};

  return (
    <div>
      <div className="bg-background min-h-[calc(100vh-64px)] py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">My Bookings</h1>
              <p className="text-muted-foreground">Manage your bus ticket bookings</p>
            </div>
            <Link to="/">
              <Button>Book New Ticket</Button>
            </Link>
          </div>

          {bookings.length > 0 ? (
            <div className="space-y-4">
              {bookings.map(booking => (
                <div
                  key={booking.id}
                  className="bg-card rounded-xl border border-border shadow-card overflow-hidden animate-fade-in"
                >
                  <div className="p-5">
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      {/* Route Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <p className="font-semibold text-foreground">{booking.busName}</p>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                            {getStatusIcon(booking.status)}
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-sm">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4 text-primary" />
                            <span className="font-medium">{booking.from}</span>
                          </div>
                          <ArrowRight className="w-4 h-4 text-muted-foreground" />
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4 text-accent" />
                            <span className="font-medium">{booking.to}</span>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-4 mt-3 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {formatDate(booking.journeyDate)}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {booking.departureTime}
                          </div>
                          <div className="flex items-center gap-1">
                            <Ticket className="w-4 h-4" />
                            Seats: {booking.selectedSeats.join(', ')}
                          </div>
                        </div>
                      </div>

                      {/* Amount & Actions */}
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">Total Paid</p>
                          <p className="text-xl font-bold text-primary">₹{booking.totalAmount}</p>
                        </div>

                        <div className="flex gap-2">
                          <Link to={`/confirmation/${booking.id}`}>
                            <Button variant="outline" size="sm">
                              View Ticket
                            </Button>
                          </Link>

                          {booking.status === 'confirmed' && (
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="destructive" size="sm">
                                  Cancel
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Cancel Booking?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Are you sure you want to cancel this booking? This action cannot be undone. 
                                    Refund will be processed within 5-7 business days.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Keep Booking</AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => handleCancel(booking.id)}
                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                  >
                                    Yes, Cancel
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Booking ID Footer */}
                  <div className="px-5 py-3 bg-secondary/50 border-t border-border flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      Booking ID: <span className="font-mono font-medium text-foreground">{booking.id}</span>
                    </span>
                    <span className="text-muted-foreground">
                      Booked on {formatDate(booking.bookingDate)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                <Ticket className="w-10 h-10 text-muted-foreground" />
              </div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-2">
                No bookings yet
              </h2>
              <p className="text-muted-foreground mb-6">
                You haven't booked any bus tickets yet. Start your journey today!
              </p>
              <Link to="/">
                <Button className="shadow-primary">Book Your First Ticket</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
