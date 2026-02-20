// import { Navbar } from './Navbar';
// import { Footer } from './Footer';

// interface LayoutProps {
//   children: React.ReactNode;
//   hideFooter?: boolean;
// }

// export function Layout({ children, hideFooter = false }: LayoutProps) {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Navbar />
//       <main className="flex-1">
//         {children}
//       </main>
//       {!hideFooter && <Footer />}
//     </div>
//   );
// }



import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Outlet } from "react-router-dom";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 ">
        <Outlet />   {/* ⭐ YEH IMPORTANT */}
      </main>

      <Footer />
    </div>
  );
}














































































// import { Navbar } from './Navbar';
// import { Footer } from './Footer';
// import { Outlet } from 'react-router-dom';

// export function Layout({ hideFooter = false }) {
//   return (
//     <div className="min-h-screen flex flex-col">
//       <Navbar />
//       <main className="flex-1">
//         <Outlet />   {/* ⭐ IMPORTANT */}
//       </main>
//       {!hideFooter && <Footer />}
//     </div>
//   );
// }
