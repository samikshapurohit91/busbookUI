// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { AuthProvider } from "./contexts/AuthContext";
// import { useEffect } from "react";
// import { initializeStorage } from "./lib/storage";
// import { Layout } from "./components/Layout";

// // Pages
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import BusListing from "./pages/BusListing";
// import SeatSelection from "./pages/SeatSelection";
// import BookingPage from "./pages/BookingPage";
// import Confirmation from "./pages/Confirmation";
// import MyBookings from "./pages/MyBookings";
// import AdminPanel from "./pages/AdminPanel";
// import NotFound from "./pages/NotFound";

// const queryClient = new QueryClient();




// function AppContent() {
//   useEffect(() => {
//     initializeStorage();
//   }, []);

//   return (
//     <Routes>

//       {/* ⭐ Pages WITH Navbar + Footer */}
//       <Route element={<Layout />}>
//         <Route path="/" element={<Home />} />
//         <Route path="/buses" element={<BusListing />} />
//         <Route path="/select-seats/:busId" element={<SeatSelection />} />
//         <Route path="/booking/:busId" element={<BookingPage />} />
//         <Route path="/confirmation/:bookingId" element={<Confirmation />} />
//         <Route path="/my-bookings" element={<MyBookings />} />
//         <Route path="/admin" element={<AdminPanel />} />
//       </Route>

//       {/* ⭐ Auth pages WITHOUT Layout */}
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />

//       {/* ⭐ Not Found */}
//       <Route path="*" element={<NotFound />} />

//     </Routes>
//   );
// }

// // function AppContent() {
// //   useEffect(() => {
// //     initializeStorage();
// //   }, []);

// //   return (
// //     <Routes element={<Layout />}>
// //       <Route path="/" element={<Home />} />
// //       <Route path="/login" element={<Login />} />
// //       <Route path="/register" element={<Register />} />
// //       <Route path="/buses" element={<BusListing />} />
// //       <Route path="/select-seats/:busId" element={<SeatSelection />} />
// //       <Route path="/booking/:busId" element={<BookingPage />} />
// //       <Route path="/confirmation/:bookingId" element={<Confirmation />} />
// //       <Route path="/my-bookings" element={<MyBookings />} />
// //       <Route path="/admin" element={<AdminPanel />} />
// //       <Route path="*" element={<NotFound />} />
// //     </Routes>

// //   );
// // }
// //   <Routes>

// //    <Route element={<Layout />}>
// //     <Route path="/" element={<Home />} />
// //     <Route path="/buses" element={<BusListing />} />
// //     <Route path="/select-seats/:busId" element={<SeatSelection />} />
// //     <Route path="/booking/:busId" element={<BookingPage />} />
// //     <Route path="/confirmation/:bookingId" element={<Confirmation />} />
// //     <Route path="/my-bookings" element={<MyBookings />} />
// //     <Route path="/admin" element={<AdminPanel />} />
// //   </Route>

// //   {/* Pages without layout */}
// //   <Route path="/login" element={<Login />} />
// //   <Route path="/register" element={<Register />} />

// //   <Route path="*" element={<NotFound />} />

// // </Routes> 
// //   );
// // }



// /* <Routes element={<Layout />}>

//   <Route path="/" element={<Home />} />
//   <Route path="/login" element={<Login />} />
//   <Route path="/register" element={<Register />} />
//   <Route path="/buses" element={<BusListing />} />
//   <Route path="/select-seats/:busId" element={<SeatSelection />} />
//   <Route path="/booking/:busId" element={<BookingPage />} />
//   <Route path="/confirmation/:bookingId" element={<Confirmation />} />
//   <Route path="/my-bookings" element={<MyBookings />} />
//   <Route path="/admin" element={<AdminPanel />} />

// </Routes>

//   );
// } */


// //  <Routes>

// // //       {/* 🔥 Pages WITH Header/Footer */}
// // //       <Route element={<Layout />}>
// // //         <Route path="/" element={<Home />} />
// // //         <Route path="/buses" element={<BusListing />} />
// // //         <Route path="/select-seats/:busId" element={<SeatSelection />} />
// // //         <Route path="/booking/:busId" element={<BookingPage />} />
// // //         <Route path="/confirmation/:bookingId" element={<Confirmation />} />
// // //         <Route path="/my-bookings" element={<MyBookings />} />
// // //         <Route path="/admin" element={<AdminPanel />} />
// // //       </Route>

// // //       {/* 🔐 Pages WITHOUT Header/Footer */}
// // //       <Route path="/login" element={<Login />} />
// // //       <Route path="/register" element={<Register />} />

// // //       <Route path="*" element={<NotFound />} />

// // //     </Routes>


// // function AppContent() {
// //   useEffect(() => {
// //     initializeStorage();
// //   }, []);

// //   return (
// //     <Routes>

      
// //       <Route element={<Layout />}>
// //         <Route path="/" element={<Home />} />
// //         <Route path="/buses" element={<BusListing />} />
// //         <Route path="/select-seats/:busId" element={<SeatSelection />} />
// //         <Route path="/booking/:busId" element={<BookingPage />} />
// //         <Route path="/confirmation/:bookingId" element={<Confirmation />} />
// //         <Route path="/my-bookings" element={<MyBookings />} />
// //         <Route path="/admin" element={<AdminPanel />} />
// //         <Route path="/login" element={<Login />} />
// //         <Route path="/register" element={<Register />} />
// //       </Route>

// //       <Route path="*" element={<NotFound />} />

// //     </Routes>


// //   );
// // }

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <TooltipProvider>
//       <AuthProvider>
//         <Toaster />
//         <Sonner />
//         <BrowserRouter>
//           <AppContent />
//         </BrowserRouter>
//       </AuthProvider>
//     </TooltipProvider>
//   </QueryClientProvider>
// );

// export default App;









import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { useEffect } from "react";
import { initializeStorage } from "./lib/storage";
import { Layout } from "./components/Layout";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BusListing from "./pages/BusListing";
import SeatSelection from "./pages/SeatSelection";
import BookingPage from "./pages/BookingPage";
import Confirmation from "./pages/Confirmation";
import MyBookings from "./pages/MyBookings";
import AdminPanel from "./pages/AdminPanel";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();


// function AppContent() {
//   useEffect(() => {
//     initializeStorage();
//   }, []);

//   return (
//     <Routes>

//       {/* Layout wrapper */}
//       <Route path="/" element={<Layout />}>

//         {/* ⭐ IMPORTANT: index route for Home */}
//         <Route index element={<Home />} />

//         <Route path="buses" element={<BusListing />} />
//         <Route path="select-seats/:busId" element={<SeatSelection />} />
//         <Route path="booking/:busId" element={<BookingPage />} />
//         <Route path="confirmation/:bookingId" element={<Confirmation />} />
//         <Route path="my-bookings" element={<MyBookings />} />
//         <Route path="admin" element={<AdminPanel />} />

//       </Route>

//       {/* Auth pages outside layout */}
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />

//       <Route path="*" element={<NotFound />} />

//     </Routes>
//   );
// }

// function AppContent() {
//   useEffect(() => {
//     initializeStorage();
//   }, []);

// return (
//      <Routes>
//   <Route path="/" element={<Layout />}>
//   <Route index element={<Home />} />
//   <Route path="buses" element={<BusListing />} />
//   <Route path="select-seats/:busId" element={<SeatSelection />} />
//   <Route path="booking/:busId" element={<BookingPage />} />
//   <Route path="confirmation/:bookingId" element={<Confirmation />} />
//   <Route path="my-bookings" element={<MyBookings />} />
//   <Route path="admin" element={<AdminPanel />} />
// </Route>


//        <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />

//        <Route path="*" element={<NotFound />} />

//  </Routes>
//   );
//  }


//   return (
//     <Routes>
//       <Route element={<Layout />}>
//       <Route path="/" element={<Home />} />
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />
//       <Route path="/buses" element={<BusListing />} />
//       <Route path="/select-seats/:busId" element={<SeatSelection />} />
//       <Route path="/booking/:busId" element={<BookingPage />} />
//       <Route path="/confirmation/:bookingId" element={<Confirmation />} />
//       <Route path="/my-bookings" element={<MyBookings />} />
//       <Route path="/admin" element={<AdminPanel />} />
//       <Route path="*" element={<NotFound />} />
//       </Route>
//     </Routes>
//   );
// }




// function AppContent() {
//   useEffect(() => {
//     initializeStorage();
//   }, []);

//   return (
//     <Routes>

//       {/* Layout wrapper */}
//       <Route path="/" element={<Layout />}>

//         <Route index element={<Home />} />
//         <Route path="buses" element={<BusListing />} />
//         <Route path="select-seats/:busId" element={<SeatSelection />} />
//         <Route path="booking/:busId" element={<BookingPage />} />
//         <Route path="confirmation/:bookingId" element={<Confirmation />} />
//         <Route path="my-bookings" element={<MyBookings />} />
//         <Route path="admin" element={<AdminPanel />} />

//       </Route>

//       {/* Auth pages outside layout */}
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />

//       <Route path="*" element={<NotFound />} />

//     </Routes>
//   );
// }

// function AppContent() {
//   useEffect(() => {
//     initializeStorage();
//   }, []);

//   return (
//     <Routes>

//       {/* 🔥 Layout wrapper */}
//       <Route element={<Layout />}>

//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/buses" element={<BusListing />} />
//         <Route path="/select-seats/:busId" element={<SeatSelection />} />
//         <Route path="/booking/:busId" element={<BookingPage />} />
//         <Route path="/confirmation/:bookingId" element={<Confirmation />} />
//         <Route path="/my-bookings" element={<MyBookings />} />
//         <Route path="/admin" element={<AdminPanel />} />

//       </Route>   {/* ⭐ YE CLOSE KARNA THA */}

//       {/* Not found page */}
//       <Route path="*" element={<NotFound />} />

//     </Routes>
//   );
// }




function AppContent() {
  useEffect(() => {
    initializeStorage();
  }, []);

  return (
    <Routes>

      <Route element={<Layout />}>

        <Route path="/" element={<Home />} />
        <Route path="/buses" element={<BusListing />} />
        <Route path="/select-seats/:busId" element={<SeatSelection />} />
        <Route path="/booking/:busId" element={<BookingPage />} />
        <Route path="/confirmation/:bookingId" element={<Confirmation />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/admin" element={<AdminPanel />} />

      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}









const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;


























// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { AuthProvider } from "./contexts/AuthContext";
// import { useEffect } from "react";
// import { initializeStorage } from "./lib/storage";
// import { Layout } from "./components/Layout";

// // Pages
// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import BusListing from "./pages/BusListing";
// import SeatSelection from "./pages/SeatSelection";
// import BookingPage from "./pages/BookingPage";
// import Confirmation from "./pages/Confirmation";
// import MyBookings from "./pages/MyBookings";
// import AdminPanel from "./pages/AdminPanel";
// import NotFound from "./pages/NotFound";

// const queryClient = new QueryClient();

// function AppContent() {
//   useEffect(() => {
//     initializeStorage();
//   }, []);

//   return (
//     <Routes>

//       {/* 🔥 Pages WITH Header/Footer */}
//       <Route element={<Layout />}>
//         <Route path="/" element={<Home />} />
//         <Route path="/buses" element={<BusListing />} />
//         <Route path="/select-seats/:busId" element={<SeatSelection />} />
//         <Route path="/booking/:busId" element={<BookingPage />} />
//         <Route path="/confirmation/:bookingId" element={<Confirmation />} />
//         <Route path="/my-bookings" element={<MyBookings />} />
//         <Route path="/admin" element={<AdminPanel />} />
//       </Route>

//       {/* 🔐 Pages WITHOUT Header/Footer */}
//       <Route path="/login" element={<Login />} />
//       <Route path="/register" element={<Register />} />

//       <Route path="*" element={<NotFound />} />

//     </Routes>
//   );
// }

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <TooltipProvider>
//       <AuthProvider>
//         <Toaster />
//         <Sonner />
//         <BrowserRouter>
//           <AppContent />
//         </BrowserRouter>
//       </AuthProvider>
//     </TooltipProvider>
//   </QueryClientProvider>
// );

// export default App;