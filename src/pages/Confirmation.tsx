import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { getBookingById } from '@/services/bookingService';
import { Booking } from '@/types';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Download, Home, Calendar, Clock, MapPin, User, Ticket } from 'lucide-react';
import jspPDF from "jspdf";
import QRCode from "qrcode";

export default function Confirmation() {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState<Booking | null>(null);

  // useEffect(() => {
  //   if (bookingId) {
  //     const bookingData = getBookingById(bookingId);
  //     if (bookingData) {
  //       setBooking(bookingData);
  //     }
  //   }
  // }, [bookingId]);


//   useEffect(() => {
//   const fetchBooking = async () => {
//     if (bookingId) {
//       try {
//         const bookingData = await getBookingById(bookingId);
//         setBooking(bookingData);
//       } catch (error) {
//         console.error("Error fetching booking:", error);
//       }
//     }
//   };

//   fetchBooking();
// }, [bookingId]);


//const [booking, setBooking] = useState<Booking | null>(null);

useEffect(() => {
  if (!bookingId) return;

  getBookingById(bookingId).then(data => {
    console.log("Booking fetched : ", data);
    setBooking(data);
  });
}, [bookingId]);

if (!booking) return <p>Loading...</p>;


const formatDate = (date: string | number) => {
    if (!date) return "-";
    const d = typeof date === "number" ? new Date(date) : new Date(date);
    return d.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatBookingDate = (date: string | number) => {
    if (!date) return "-";
    const d = typeof date === "number" ? new Date(date) : new Date(date);
    return d.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };




  // const formatDate = (dateStr: string) => {
  //   return new Date(dateStr).toLocaleDateString('en-US', {
  //     weekday: 'long',
  //     month: 'long',
  //     day: 'numeric',
  //     year: 'numeric',
  //   });
  // };

  // const formatBookingDate = (dateStr: string) => {
  //   return new Date(dateStr).toLocaleString('en-US', {
  //     month: 'short',
  //     day: 'numeric',
  //     year: 'numeric',
  //     hour: '2-digit',
  //     minute: '2-digit',
  //   });
  // };

  if (!booking) {
    return (
      <div>
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-muted-foreground">Loading booking details...</p>
        </div>
      </div>
    );
  }



//   const downloadTicket = () => {
//   if (!booking) return;

//   const doc = new jspPDF();

//   doc.setFontSize(18);
//   doc.text("Bus Ticket", 80, 20);

//   doc.setFontSize(12);
//   doc.text(`Passenger Name: ${booking.passengerName}`, 20, 40);
//   doc.text(`Email: ${booking.passengerEmail}`, 20, 50);
//   doc.text(`From: ${booking.from}`, 20, 60);
//   doc.text(`To: ${booking.to}`, 20, 70);
//   doc.text(`Bus Name: ${booking.busName}`, 20, 80);
//   doc.text(`Seats: ${booking.selectedSeats.join(', ')}`, 20, 90);
//   doc.text(`Journey Date: ${new Date(booking.journeyDate).toLocaleString()}`, 20, 100);
//   doc.text(`Booking ID: ${booking.id}`, 20, 110);
//   doc.text(`Total Paid: $${booking.totalAmount}`, 20, 120);

//   // PDF download
//   doc.save(`Ticket_${booking.id}.pdf`);
// };




// const downloadTicket = () => {
//   if (!booking) return;

//   const doc = new jspPDF({
//     orientation: "portrait",
//     unit: "pt",
//     format: "a4",
//   });

//   const pageWidth = doc.internal.pageSize.getWidth();

//   // ---------- Header ----------
//   doc.setFillColor(30, 144, 255); // blue header
//   doc.rect(0, 0, pageWidth, 60, "F");

//   doc.setTextColor(255, 255, 255);
//   doc.setFontSize(22);
//   doc.setFont("helvetica", "bold");
//   doc.text("E-Ticket", pageWidth / 2, 40, { align: "center" });

//   // ---------- Booking Info ----------
//   doc.setTextColor(0, 0, 0);
//   doc.setFontSize(12);
//   doc.setFont("helvetica", "normal");

//   let y = 80;

//   doc.text(`Booking ID: ${booking.id}`, 40, y); y += 20;
//   doc.text(`Passenger Name: ${booking.passengerName}`, 40, y); y += 20;
//   doc.text(`Email: ${booking.passengerEmail}`, 40, y); y += 20;
//   doc.text(`Phone: ${booking.passengerPhone || '-'}`, 40, y); y += 20;

//   doc.text(`Bus Name: ${booking.busName}`, 40, y); y += 20;
//   doc.text(`From: ${booking.from}`, 40, y); y += 20;
//   doc.text(`To: ${booking.to}`, 40, y); y += 20;
//   doc.text(`Seats: ${booking.selectedSeats.join(", ")}`, 40, y); y += 20;
//   doc.text(`Journey Date: ${new Date(booking.journeyDate).toLocaleString()}`, 40, y); y += 20;
//   doc.text(`Booked On: ${new Date(booking.bookingDate).toLocaleString()}`, 40, y); y += 20;

//   doc.setFont("helvetica", "bold");
//   doc.text(`Total Paid: $${booking.totalAmount}`, 40, y); y += 30;

//   // ---------- Footer ----------
//   doc.setFont("helvetica", "italic");
//   doc.setFontSize(10);
//   doc.setTextColor(100);
//   doc.text("Please carry a valid ID. Show this ticket to the conductor.", pageWidth / 2, 780, { align: "center" });
//   doc.text("Thank you for booking with BusBook!", pageWidth / 2, 800, { align: "center" });

//   // Save PDF
//   doc.save(`Ticket_${booking.id}.pdf`);
// };




const downloadTicket = async () => {
  if (!booking) return;

  const doc = new jspPDF({ orientation: "portrait", unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();

  // ---------- Header ----------
  doc.setFillColor(30, 144, 255); // blue
  doc.rect(0, 0, pageWidth, 60, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("E-Ticket", pageWidth / 2, 40, { align: "center" });

  // ---------- Passenger Info ----------
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "normal");
  let y = 80;
  doc.text(`Booking ID: ${booking.id}`, 40, y); y += 20;
  doc.text(`Passenger: ${booking.passengerName}`, 40, y); y += 20;
  doc.text(`Email: ${booking.passengerEmail}`, 40, y); y += 20;
  doc.text(`Phone: ${booking.passengerPhone || '-'}`, 40, y); y += 30;

  // ---------- Route Box ----------
  doc.setFillColor(230, 245, 255);
  doc.rect(40, y, pageWidth - 80, 50, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
 // doc.text(`${booking.from}`, 60, y + 20);
 // doc.text(`${booking.to}`, pageWidth - 100, y + 20);
  doc.setDrawColor(30, 144, 255);
  doc.setLineWidth(1);
  doc.line(80, y + 35, pageWidth - 80, y + 35); // separator line
  y += 70;

  // ---------- Seats ----------
  doc.setFont("helvetica", "bold");
  doc.text("Seats:", 40, y);
  booking.selectedSeats.forEach((seat, index) => {
    const x = 80 + index * 50;
    doc.setFillColor(30, 144, 255);
    doc.rect(x, y - 12, 40, 20, "F");
    doc.setTextColor(255, 255, 255);
    doc.text(seat, x + 20, y + 3, { align: "center" });
  });
  y += 40;

  // ---------- Dates & Amount ----------
  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "normal");
  doc.text(`Journey Date: ${new Date(booking.journeyDate).toLocaleString()}`, 40, y); y += 20;
  doc.text(`Booked On: ${new Date(booking.bookingDate).toLocaleString()}`, 40, y); y += 20;

  doc.setFont("helvetica", "bold");
  doc.text(`Total Paid: Rs.${booking.totalAmount}`, 40, y); y += 30;

  // ---------- Status ----------
  doc.setFillColor(198, 239, 206); // green
  doc.setTextColor(0, 100, 0);
  doc.rect(40, y - 15, 100, 20, "F");
  doc.text(booking.status.toUpperCase(), 40 + 50, y, { align: "center" });

  // ---------- QR Code ----------
  const qrData = `BookingID:${booking.id}|Passenger:${booking.passengerName}`;
  const qrUrl = await QRCode.toDataURL(qrData);

  doc.addImage(qrUrl, "PNG", pageWidth - 140, y - 30, 100, 100);

  // ---------- Footer ----------
  doc.setFont("helvetica", "italic");
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text("Show this e-ticket and valid ID to the conductor.", pageWidth / 2, 780, { align: "center" });
  doc.text("Thank you for booking with BusBook!", pageWidth / 2, 800, { align: "center" });

  doc.save(`Ticket_${booking.id}.pdf`);
};

  return (
    <div>
      <div className="bg-background min-h-[calc(100vh-64px)] py-8">
        <div className="container mx-auto px-4 max-w-2xl">
          {/* Success Header */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-success/10 mb-4">
              <CheckCircle2 className="w-12 h-12 text-success" />
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground mb-2">
              Booking Confirmed!
            </h1>
            <p className="text-muted-foreground">
              Your ticket has been booked successfully. Have a safe journey!
            </p>
          </div>

          {/* Ticket Card */}
          <div className="bg-card rounded-2xl border border-border shadow-lg overflow-hidden animate-scale-in">
            {/* Header */}
            <div className="hero-gradient px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-primary-foreground">
                  <Ticket className="w-5 h-5" />
                  <span className="font-semibold">E-Ticket</span>
                </div>
                <div className="text-right text-primary-foreground">
                  <p className="text-xs opacity-80">Booking ID</p>
                  <p className="font-mono font-bold">{booking.id}</p>
                </div>
              </div>
            </div>

            {/* Bus & Route Info */}
            <div className="p-6 border-b border-border">
              <p className="font-display text-lg font-semibold text-foreground mb-4">{booking.busName}</p>
              
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-2xl font-bold text-foreground">{booking.departureTime}</p>
                  <p className="text-sm text-muted-foreground">{booking.from }</p>
                </div>
                <div className="flex-1 flex items-center gap-2 px-4">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <div className="h-0.5 flex-1 bg-gradient-to-r from-primary to-accent" />
                  <div className="w-3 h-3 rounded-full bg-accent" />
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-foreground">{booking.to }</p>
                  <p className="text-sm text-muted-foreground">Destination</p>
                </div>
              </div>
            </div>

            {/* Journey Details */}
            <div className="p-6 grid grid-cols-2 gap-4 border-b border-border">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Journey Date</p>
                  <p className="text-sm font-medium text-foreground">{formatDate(booking.journeyDate)}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Passenger</p>
                  <p className="text-sm font-medium text-foreground">{booking.passengerName}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Ticket className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Seats</p>
                  <p className="text-sm font-medium text-foreground">{booking.selectedSeats.join(', ')}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-primary mt-0.5" />
                <div>
                  <p className="text-xs text-muted-foreground">Booked On</p>
                  <p className="text-sm font-medium text-foreground">{formatBookingDate(booking.bookingDate)}</p>
                </div>
              </div>
            </div>

            {/* Amount */}
            <div className="p-6 bg-secondary/50">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total Amount Paid</span>
                <span className="text-2xl font-bold text-primary">₹{booking.totalAmount}</span>
              </div>
            </div>

            {/* Status Badge */}
            <div className="px-6 py-4 flex items-center justify-between border-t border-border">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-success/10 text-success rounded-full text-sm font-medium">
                <CheckCircle2 className="w-4 h-4" />
                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
              </span>
              <p className="text-xs text-muted-foreground">
                Confirmation sent to {booking.passengerEmail}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <Button variant="outline" className="flex-1 gap-2" onClick ={downloadTicket}>
              <Download className="w-4 h-4" />
              Download Ticket
            </Button>
            <Link to="/" className="flex-1">
              <Button className="w-full gap-2">
                <Home className="w-4 h-4" />
                Back to Home
              </Button>
            </Link>
          </div>

          {/* Instructions */}
          <div className="mt-8 p-4 bg-secondary/50 rounded-lg">
            <h3 className="font-semibold text-foreground mb-2">Important Instructions</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Please carry a valid government ID proof during the journey</li>
              <li>• Reach the boarding point 15 minutes before departure</li>
              <li>• Show this e-ticket or booking ID to the bus conductor</li>
              <li>• For any queries, contact our 24/7 helpline: 1-800-BUS-BOOK</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}








































// import { useEffect, useState } from 'react';
// import { useParams, Link } from 'react-router-dom';
// import { Layout } from '@/components/Layout';
// import { getBookingById } from '@/services/bookingService';
// import { Booking } from '@/types';
// import { Button } from '@/components/ui/button';
// import { CheckCircle2, Download, Home, Calendar, Clock, MapPin, User, Ticket } from 'lucide-react';
// import jspPDF from "jspdf";
// import QRCode from "qrcode";

// export default function Confirmation() {
//   const { bookingId } = useParams();
//   const [booking, setBooking] = useState<Booking | null>(null);

//   // Fetch booking
//   useEffect(() => {
//     if (!bookingId) return;

//     getBookingById(bookingId).then(data => {
//       console.log("Booking fetched : ", data);
//       setBooking(data);
//     });
//   }, [bookingId]);

//   if (!booking) return <p>Loading...</p>;

//   const formatDate = (date: string | number) => {
//     if (!date) return "-";
//     const d = typeof date === "number" ? new Date(date) : new Date(date);
//     return d.toLocaleDateString("en-US", {
//       weekday: "long",
//       month: "long",
//       day: "numeric",
//       year: "numeric",
//     });
//   };

//   const formatBookingDate = (date: string | number) => {
//     if (!date) return "-";
//     const d = typeof date === "number" ? new Date(date) : new Date(date);
//     return d.toLocaleString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   // Download PDF ticket
//   const downloadTicket = async () => {
//     if (!booking) return;

//     const doc = new jspPDF({ orientation: "portrait", unit: "pt", format: "a4" });
//     const pageWidth = doc.internal.pageSize.getWidth();
//     let y = 80;

//     // Header
//     doc.setFillColor(30, 144, 255);
//     doc.rect(0, 0, pageWidth, 60, "F");
//     doc.setTextColor(255, 255, 255);
//     doc.setFontSize(22);
//     doc.setFont("helvetica", "bold");
//     doc.text("E-Ticket", pageWidth / 2, 40, { align: "center" });

//     // Passenger Info
//     doc.setTextColor(0, 0, 0);
//     doc.setFont("helvetica", "normal");
//     doc.text(`Booking ID: ${booking.id}`, 40, y); y += 20;
//     doc.text(`Passenger: ${booking.passengerName}`, 40, y); y += 20;
//     doc.text(`Email: ${booking.passengerEmail}`, 40, y); y += 20;
//     doc.text(`Phone: ${booking.passengerPhone || '-'}`, 40, y); y += 30;

//     // Route Box
//     doc.setFillColor(230, 245, 255);
//     doc.rect(40, y, pageWidth - 80, 50, "F");
//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(14);
//     doc.text(`${booking.from || booking.from}`, 60, y + 20);
//     doc.text(`${booking.to || booking.to}`, pageWidth - 100, y + 20);
//     doc.setDrawColor(30, 144, 255);
//     doc.setLineWidth(1);
//     doc.line(80, y + 35, pageWidth - 80, y + 35);
//     y += 70;

//     // Seats
//     doc.text("Seats:", 40, y);
//     booking.selectedSeats.forEach((seat, index) => {
//       const x = 80 + index * 50;
//       doc.setFillColor(30, 144, 255);
//       doc.rect(x, y - 12, 40, 20, "F");
//       doc.setTextColor(255, 255, 255);
//       doc.text(seat, x + 20, y + 3, { align: "center" });
//     });
//     y += 40;

//     // Dates & Amount
//     doc.setTextColor(0, 0, 0);
//     doc.setFont("helvetica", "normal");
//     doc.text(`Journey Date: ${new Date(booking.journeyDate).toLocaleString()}`, 40, y); y += 20;
//     doc.text(`Booked On: ${new Date(booking.bookingDate).toLocaleString()}`, 40, y); y += 20;

//     doc.setFont("helvetica", "bold");
//     doc.text(`Total Paid: $${booking.totalAmount}`, 40, y); y += 30;

//     // Status
//     doc.setFillColor(198, 239, 206);
//     doc.setTextColor(0, 100, 0);
//     doc.rect(40, y - 15, 100, 20, "F");
//     doc.text(booking.status.toUpperCase(), 40 + 50, y, { align: "center" });

//     // QR Code
//     const qrData = `BookingID:${booking.id}|Passenger:${booking.passengerName}`;
//     const qrUrl = await QRCode.toDataURL(qrData);
//     doc.addImage(qrUrl, "PNG", pageWidth - 140, y - 30, 100, 100);

//     // Footer
//     doc.setFont("helvetica", "italic");
//     doc.setFontSize(10);
//     doc.setTextColor(100);
//     doc.text("Show this e-ticket and valid ID to the conductor.", pageWidth / 2, 780, { align: "center" });
//     doc.text("Thank you for booking with BusBook!", pageWidth / 2, 800, { align: "center" });

//     doc.save(`Ticket_${booking.id}.pdf`);
//   };

//   return (
//     <div>
//       <div className="bg-background min-h-[calc(100vh-64px)] py-8">
//         <div className="container mx-auto px-4 max-w-2xl">
//           {/* Success Header */}
//           <div className="text-center mb-8 animate-fade-in">
//             <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-success/10 mb-4">
//               <CheckCircle2 className="w-12 h-12 text-success" />
//             </div>
//             <h1 className="font-display text-3xl font-bold text-foreground mb-2">
//               Booking Confirmed!
//             </h1>
//             <p className="text-muted-foreground">
//               Your ticket has been booked successfully. Have a safe journey!
//             </p>
//           </div>

//           {/* Ticket Card */}
//           <div className="bg-card rounded-2xl border border-border shadow-lg overflow-hidden animate-scale-in">
//             {/* Header */}
//             <div className="hero-gradient px-6 py-4">
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center gap-2 text-primary-foreground">
//                   <Ticket className="w-5 h-5" />
//                   <span className="font-semibold">E-Ticket</span>
//                 </div>
//                 <div className="text-right text-primary-foreground">
//                   <p className="text-xs opacity-80">Booking ID</p>
//                   <p className="font-mono font-bold">{booking.id}</p>
//                 </div>
//               </div>
//             </div>

//             {/* Bus & Route Info */}
//             <div className="p-6 border-b border-border">
//               <p className="font-display text-lg font-semibold text-foreground">{booking.busName || booking.passengerName}</p>
              
//               <div className="flex items-center gap-4">
//                 <div>
//                   <p className="text-2xl font-bold text-foreground">{booking.departureTime || booking.departureTime}</p>
//                   <p className="text-sm text-muted-foreground">{booking.from || booking.from}</p>
//                 </div>
//                 <div className="flex-1 flex items-center gap-2 px-4">
//                   <div className="w-3 h-3 rounded-full bg-primary" />
//                   <div className="h-0.5 flex-1 bg-gradient-to-r from-primary to-accent" />
//                   <div className="w-3 h-3 rounded-full bg-accent" />
//                 </div>
//                 <div className="text-right">
//                   <p className="text-2xl font-bold text-foreground">{booking.to || booking.to}</p>
//                   <p className="text-sm text-muted-foreground">Destination</p>
//                 </div>
//               </div>
//             </div>

//             {/* Journey Details */}
//             <div className="p-6 grid grid-cols-2 gap-4 border-b border-border">
//               <div className="flex items-start gap-3">
//                 <Calendar className="w-5 h-5 text-primary mt-0.5" />
//                 <div>
//                   <p className="text-xs text-muted-foreground">Journey Date</p>
//                   <p className="text-sm font-medium text-foreground">{formatDate(booking.journeyDate)}</p>
//                 </div>
//               </div>
//               <div className="flex items-start gap-3">
//                 <User className="w-5 h-5 text-primary mt-0.5" />
//                 <div>
//                   <p className="text-xs text-muted-foreground">Passenger</p>
//                   <p className="text-sm font-medium text-foreground">{booking.passengerName}</p>
//                 </div>
//               </div>
//               <div className="flex items-start gap-3">
//                 <Ticket className="w-5 h-5 text-primary mt-0.5" />
//                 <div>
//                   <p className="text-xs text-muted-foreground">Seats</p>
//                   <p className="text-sm font-medium text-foreground">{booking.selectedSeats.join(', ')}</p>
//                 </div>
//               </div>
//               <div className="flex items-start gap-3">
//                 <Clock className="w-5 h-5 text-primary mt-0.5" />
//                 <div>
//                   <p className="text-xs text-muted-foreground">Booked On</p>
//                   <p className="text-sm font-medium text-foreground">{formatBookingDate(booking.bookingDate)}</p>
//                 </div>
//               </div>
//             </div>

//             {/* Amount & Status */}
//             <div className="p-6 bg-secondary/50">
//               <div className="flex items-center justify-between">
//                 <span className="text-muted-foreground">Total Amount Paid</span>
//                 <span className="text-2xl font-bold text-primary">${booking.totalAmount}</span>
//               </div>
//             </div>

//             <div className="px-6 py-4 flex items-center justify-between border-t border-border">
//               <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-success/10 text-success rounded-full text-sm font-medium">
//                 <CheckCircle2 className="w-4 h-4" />
//                 {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
//               </span>
//               <p className="text-xs text-muted-foreground">
//                 Confirmation sent to {booking.passengerEmail}
//               </p>
//             </div>
//           </div>

//           {/* Actions */}
//           <div className="flex flex-col sm:flex-row gap-3 mt-6">
//             <Button variant="outline" className="flex-1 gap-2" onClick={downloadTicket}>
//               <Download className="w-4 h-4" />
//               Download Ticket
//             </Button>
//             <Link to="/" className="flex-1">
//               <Button className="w-full gap-2">
//                 <Home className="w-4 h-4" />
//                 Back to Home
//               </Button>
//             </Link>
//           </div>

//           {/* Instructions */}
//           <div className="mt-8 p-4 bg-secondary/50 rounded-lg">
//             <h3 className="font-semibold text-foreground mb-2">Important Instructions</h3>
//             <ul className="text-sm text-muted-foreground space-y-1">
//               <li>• Please carry a valid government ID proof during the journey</li>
//               <li>• Reach the boarding point 15 minutes before departure</li>
//               <li>• Show this e-ticket or booking ID to the bus conductor</li>
//               <li>• For any queries, contact our 24/7 helpline: 1-800-BUS-BOOK</li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }