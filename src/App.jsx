//import BusList from "./components/BusList";
import BusListing from "./pages/BusListing";

function App() {
  return (
    <div>
      <h1>Simple Bus Booking</h1>
      <BusListing />
    </div>
  );
}

//export default App;



// import { AuthProvider } from "@/contexts/AuthContext";

// function App() {
//   return (
//     <AuthProvider>
//       {/* your routes */}
//     </AuthProvider>
//   );
// }




// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { AuthProvider } from "@/contexts/AuthContext";

// import Home from "@/pages/Home";
// import Login from "@/pages/Login";
// import Register from "@/pages/Register";
// import BookingPage from "@/pages/BookingPage";
// import Confirmation from "@/pages/Confirmation";
// import MyBookings from "@/pages/MyBookings";
// import AdminPanel from "@/pages/AdminPanel";

// function App() {
//   return (
//     <BrowserRouter>
//       <AuthProvider>
//         <Routes>

//           {/* Public Routes */}
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />

//           {/* User Routes */}
//           <Route path="/booking/:busId" element={<BookingPage />} />
//           <Route path="/confirmation/:bookingId" element={<Confirmation />} />
//           <Route path="/my-bookings" element={<MyBookings />} />

//           {/* Admin */}
//           <Route path="/admin" element={<AdminPanel />} />

//         </Routes>
//       </AuthProvider>
//     </BrowserRouter>
//   );
// }

// export default App;





