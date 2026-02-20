// import { useEffect, useState } from 'react';
// import { useSearchParams, useNavigate, Link } from 'react-router-dom';
// import { Layout } from '@/components/Layout';
// import { SearchForm } from '@/components/SearchForm';
// import { BusCard } from '@/components/BusCard';
// //import { searchBuses, getBuses } from '@/lib/storage';
// import { getBuses } from '@/services/busService';
// //import api from 'src/services/api';
// import { Bus } from '@/types';
// import { ArrowLeft, Bus as BusIcon, Filter, SlidersHorizontal } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// export default function BusListing() {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();
//   const [buses, setBuses] = useState<Bus[]>([]);
//   const [sortBy, setSortBy] = useState('price');
//   const [filterType, setFilterType] = useState('all');

//   const from = searchParams.get('from') || '';
//   const to = searchParams.get('to') || '';
//   const date = searchParams.get('date') || new Date().toISOString().split('T')[0];



// useEffect(() => {
//     getBuses()
//       .then(res => setBuses(res))
//       .catch(err => console.error('Error fetching buses:', err));
//   }, []);




// // useEffect(() => {
// //   const fetchBuses = async () => {
// //     try {
// //       const res = await getBuses();
// //       setBuses(res);
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };
// //   fetchBuses();
// // }, []);

// useEffect(() => {
//   const fetchBuses = async () => {
//     try {
//        const res = await getBuses(); // all buses from backend

//     //   // filter based on search params
//     //   const filteredBuses = res.filter(bus => {
//     //     return (
//     //       (!from || bus.from.toLowerCase() === from.toLowerCase()) &&
//     //       (!to || bus.to.toLowerCase() === to.toLowerCase()) &&
//     //       (!date || bus.date === date)
//     //     );
//     //   });
    
// //         const filteredBuses = res.filter(bus => {
// //   const busFrom = bus.from?.toLowerCase() || '';
// //   const busTo = bus.to?.toLowerCase() || '';
// //   const searchFrom = from.toLowerCase();
// //   const searchTo = to.toLowerCase();

// //   return (
// //     (!from || busFrom === searchFrom) &&
// //     (!to || busTo === searchTo) &&
// //     (!date || bus.date === date)
// //   );
// // });

// // const filteredBuses = res.filter(bus => {
// //   const busFrom = (bus.from || bus.from || '').toLowerCase();
// //   const busTo = (bus.to || bus.to || '').toLowerCase();
// //   const searchFrom = from.toLowerCase();
// //   const searchTo = to.toLowerCase();

// //   return (
// //     (!from || busFrom === searchFrom) &&
// //     (!to || busTo === searchTo) &&
// //     (!date || bus.date === date)
// //   );
// // });

// const filteredBuses = res.filter(bus => {
//         if (!bus.from || !bus.to) return false; // agar null ho to ignore
//         const busFrom = bus.from.toLowerCase().trim();
//         const busTo = bus.to.toLowerCase().trim();
//         const searchFrom = from.toLowerCase().trim();
//         const searchTo = to.toLowerCase().trim();

//         return busFrom === searchFrom && busTo === searchTo && bus.date === date;

// });
    

//       setBuses(filteredBuses);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   fetchBuses();
// }, [from, to, date]);






// //   useEffect(() => {
// //     const fetchBuses = async () => {
// //       try {
// //         const res = await getBuses(); // all buses from backend

// //         // ✅ filter based on search params
// //         const filteredBuses = res.filter(bus => {
// //           return (
// //             (from ? bus.from.toLowerCase() === from.toLowerCase() : true) &&
// //             (to ? bus.to.toLowerCase() === to.toLowerCase() : true) &&
// //             (date ? bus.date === date : true)
// //           );
// //         });

// //         setBuses(filteredBuses);
// //       } catch (err) {
// //         console.error(err);
// //       }
// //     };

// //     fetchBuses();
// //   }, [from, to, date]);
// // }





// //   useEffect(() => {
// //     if (from && to && date) {
// //       const results = searchBuses(from, to, date);
// //       setBuses(results);
// //     } else {
// //       // Show all buses if no search params
// //       setBuses(getBuses());
// //     }
// //   }, [from, to, date]);

// //   useEffect(() => {
// //   api.get("/api/buses")
// //     .then((res) => {
// //       console.log("Data from backend:", res.data); // ye check karne ke liye
// //       setBuses(res.data);
// //     })
// //     .catch((err) => {
// //       console.log("Error fetching buses:", err);
// //     });
// // }, []);

//   const formatDate = (dateStr: string) => {
//     return new Date(dateStr).toLocaleDateString('en-US', {
//       weekday: 'long',
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric',
//     });
//   };

//   // Sort and filter buses
//   const processedBuses = [...buses]
//     .filter(bus => filterType === 'all' || bus.busType.toLowerCase().includes(filterType.toLowerCase()))
//     .sort((a, b) => {
//       switch (sortBy) {
//         case 'price':
//           return a.price - b.price;
//         case 'price-desc':
//           return b.price - a.price;
//         case 'departure':
//           return a.departureTime.localeCompare(b.departureTime);
//         case 'rating':
//           return b.rating - a.rating;
//         case 'seats':
//           return b.availableSeats - a.availableSeats;
//         default:
//           return 0;
//       }
//     });

//   return (
//     <div>
//       {/* Search Header */}
//       <section className="bg-primary py-6">
//         <div className="container mx-auto px-4">
//           <SearchForm />
//         </div>
//       </section>

//       {/* Results Section */}
//       <section className="py-8 bg-background min-h-[60vh]">
//         <div className="container mx-auto px-4">
//           {/* Results Header */}
//           <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
//             <div>
//               <button
//                 onClick={() => navigate('/')}
//                 className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-2"
//               >
//                 <ArrowLeft className="w-4 h-4" />
//                 Back to Home
//               </button>
//               <h1 className="font-display text-2xl font-bold text-foreground">
//                 {from && to ? `${from} → ${to}` : 'All Available Buses'}
//               </h1>
//               <p className="text-muted-foreground">
//                 {date && formatDate(date)} • {processedBuses.length} buses found
//               </p>
//             </div>

//             <div className="flex gap-3">
//               <Select value={filterType} onValueChange={setFilterType}>
//                 <SelectTrigger className="w-40">
//                   <Filter className="w-4 h-4 mr-2" />
//                   <SelectValue placeholder="Bus Type" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All Types</SelectItem>
//                   <SelectItem value="ac">AC</SelectItem>
//                   <SelectItem value="sleeper">Sleeper</SelectItem>
//                   <SelectItem value="seater">Seater</SelectItem>
//                   <SelectItem value="volvo">Volvo</SelectItem>
//                 </SelectContent>
//               </Select>

//               <Select value={sortBy} onValueChange={setSortBy}>
//                 <SelectTrigger className="w-44">
//                   <SlidersHorizontal className="w-4 h-4 mr-2" />
//                   <SelectValue placeholder="Sort by" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="price">Price: Low to High</SelectItem>
//                   <SelectItem value="price-desc">Price: High to Low</SelectItem>
//                   <SelectItem value="departure">Departure Time</SelectItem>
//                   <SelectItem value="rating">Rating</SelectItem>
//                   <SelectItem value="seats">Available Seats</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>

//           {/* Bus Cards */}
//           {processedBuses.length > 0 ? (
//             <div className="space-y-4">
//               {processedBuses.map(bus => (
//                 <BusCard key={bus.id} bus={bus} searchDate={date} />
//               ))}
//             </div>
//           ) : (
//             <div className="text-center py-16">
//               <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
//                 <BusIcon className="w-10 h-10 text-muted-foreground" />
//               </div>
//               <h2 className="font-display text-xl font-semibold text-foreground mb-2">
//                 No buses found
//               </h2>
//               <p className="text-muted-foreground mb-6 max-w-md mx-auto">
//                 We couldn't find any buses for this route. Try changing your search criteria or date.
//               </p>
//               <Link to="/">
//                 <Button>Search Again</Button>
//               </Link>
//             </div>
//           )}
//         </div>
//       </section>
//     </div>
//   );
// }











//--------------------------------------------------------

// import { useEffect, useState } from 'react';
// import { useSearchParams, useNavigate, Link } from 'react-router-dom';
// import { Layout } from '@/components/Layout';
// import { SearchForm } from '@/components/SearchForm';
// import { BusCard } from '@/components/BusCard';
// import { getBuses } from '@/services/busService';
// import { Bus } from '@/types';
// import { ArrowLeft, Bus as BusIcon } from 'lucide-react';
// import { Button } from '@/components/ui/button';

// export default function BusListing() {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();
//   const [buses, setBuses] = useState<Bus[]>([]);

//   const from = (searchParams.get('from') || '').toLowerCase().trim();
//   const to = (searchParams.get('to') || '').toLowerCase().trim();
//   const date = (searchParams.get('date') || new Date().toISOString().split('T')[0]).split('T')[0];

//   // useEffect(() => {
//   //   const fetchBuses = async () => {
//   //     try {
//   //       const res = await getBuses(); // Fetch all buses from backend

//   //       // Map & normalize
//   //       const mappedBuses = res.map(bus => ({
//   //         ...bus,
//   //         from: (bus.from || bus.from || '').toLowerCase().trim(),
//   //         to: (bus.to || bus.to || '').toLowerCase().trim(),
//   //         date: (bus.date || bus.date || '').split('T')[0],
//   //       }));

//   //       // Filter based on search params
//   //       const filteredBuses = mappedBuses.filter(bus => 
//   //         (!from || bus.from === from) &&
//   //         (!to || bus.to === to) &&
//   //         (!date || bus.date === date)
//   //       );

//   //       console.log("Mapped Buses:", mappedBuses);
//   //       console.log("Filtered Buses:", filteredBuses);

//   //       setBuses(filteredBuses);
//   //     } catch (err) {
//   //       console.error('Error fetching buses:', err);
//   //     }
//   //   };

//   //   fetchBuses();
//   // }, [from, to, date]);


// //   useEffect(() => {
// //   const fetchBuses = async () => {
// //     try {
// //        const res = await getBuses(); // all buses from backend

// //        // ✅ map with fallback for from/to
// //        const mappedBuses = res.map(bus => ({
// //          ...bus,
// //          from: (bus.from || bus.from || '').trim(),
// //          to: (bus.to || bus.to || '').trim(),
// //          date: (bus.date || bus.date || '').split('T')[0],
// //        }));

// //        // filter based on search params
// //        const filteredBuses = mappedBuses.filter(bus => {
// //          const busFrom = bus.from.toLowerCase();
// //          const busTo = bus.to.toLowerCase();
// //          const searchFrom = from.toLowerCase();
// //          const searchTo = to.toLowerCase();

// //          return (
// //            (!from || busFrom === searchFrom) &&
// //            (!to || busTo === searchTo) &&
// //            (!date || bus.date === date)
// //          );
// //        });

// //        setBuses(filteredBuses);
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   fetchBuses();
// // }, [from, to, date]);




// // useEffect(() => {
// //   const fetchBuses = async () => {
// //     try {
// //       const res = await getBuses(); // backend se saari buses le lo

// //       // from/to aur date ko proper map karo
// //       const mappedBuses = res.map(bus => ({
// //         ...bus,
// //         from: ( bus.from || '').toLowerCase().trim(),
// //         to: (  bus.to || '').toLowerCase().trim(),
// //         date: (bus.date || bus.date || '').split('T')[0],
// //       }));

// //       const searchFrom = from.toLowerCase();
// //       const searchTo = to.toLowerCase();

// //       const filteredBuses = mappedBuses.filter(bus => {
// //         return (
// //           (!from || bus.from === searchFrom) &&
// //           (!to || bus.to === searchTo) &&
// //           (!date || bus.date === date)
// //         );
// //       });

// //       console.log('Mapped Buses:', mappedBuses);
// //       console.log('Filtered Buses:', filteredBuses);

// //       setBuses(filteredBuses);
// //     } catch (err) {
// //       console.error(err);
// //     }
// //   };

// //   fetchBuses();
// // }, [from, to, date]);



// useEffect(() => {
//   const fetchBuses = async () => {
//     try {
//       const res = await getBuses(); // Backend se saari buses fetch karo

//       // ✅ Map buses: from/to aur date ko proper format me set karo
//       const mappedBuses = res.map(bus => ({
//         ...bus,
//         from: (bus.from || '').toLowerCase().trim(), // fromLocation nahi hai, bus.from use karenge
//         to: (bus.to || '').toLowerCase().trim(),     // toLocation nahi hai, bus.to use karenge
//         date: (bus.date || '').split('T')[0],        // YYYY-MM-DD format
//       }));

//       console.log("Mapped Buses:", mappedBuses);

//       // ✅ Filter based on search params
//       const searchFrom = from.toLowerCase();
//        const filteredBuses = mappedBuses.filter(bus => {
//         const busFrom = bus.from;
//         const busTo = bus.to;
//         const searchTo = to.toLowerCase();

//         return (
//           (!from || busFrom === searchFrom) &&
//           (!to || busTo === searchTo) &&
//           (!date || bus.date === date)
//         );
//       });

// //       const filteredBuses = mappedBuses.filter(bus => 
// //   (!from || bus.from === from.toLowerCase()) &&
// //   (!to || bus.to === to.toLowerCase()) &&
// //   (!date || bus.date === date)
// // );

//       console.log("Filtered Buses:", filteredBuses);
//       setBuses(filteredBuses);

//     } catch (err) {
//       console.error('Error fetching buses:', err);
//     }
//   };

//   fetchBuses();
// }, [from, to, date]);

//   const formatDate = (dateStr: string) => {
//     return new Date(dateStr).toLocaleDateString('en-US', {
//       weekday: 'long',
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric',
//     });
//   };

//   return (
//     <div>
//       <section className="bg-primary py-6">
//         <div className="container mx-auto px-4">
//           <SearchForm />
//         </div>
//       </section>

//       <section className="py-8 bg-background min-h-[60vh]">
//         <div className="container mx-auto px-4">
//           <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
//             <div>
//               <button
//                 onClick={() => navigate('/')}
//                 className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-2"
//               >
//                 <ArrowLeft className="w-4 h-4" />
//                 Back to Home
//               </button>
//               <h1 className="font-display text-2xl font-bold text-foreground">
//                 {from && to ? `${from} → ${to}` : 'All Available Buses'}
//               </h1>
//               <p className="text-muted-foreground">
//                 {date && formatDate(date)} • {buses.length} buses found
//               </p>
//             </div>
//           </div>

//           {buses.length > 0 ? (
//             <div className="space-y-4">
//               {buses.map(bus => (
//                 <BusCard key={bus.id} bus={bus} searchDate={date} />
//               ))}
//             </div>
//           ) : (
//             <div className="text-center py-16">
//               <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
//                 <BusIcon className="w-10 h-10 text-muted-foreground" />
//               </div>
//               <h2 className="font-display text-xl font-semibold text-foreground mb-2">
//                 No buses found
//               </h2>
//               <p className="text-muted-foreground mb-6 max-w-md mx-auto">
//                 We couldn't find any buses for this route. Try changing your search criteria or date.
//               </p>
//               <Link to="/">
//                 <Button>Search Again</Button>
//               </Link>
//             </div>
//           )}
//         </div>
//       </section>
//     </div>
//   );
// }




// import { useEffect, useState } from 'react';
// import { useSearchParams, useNavigate, Link } from 'react-router-dom';
// import { Layout } from '@/components/Layout';
// import { SearchForm } from '@/components/SearchForm';
// import { BusCard } from '@/components/BusCard';
// import { getBuses } from '@/services/busService';
// import { Bus } from '@/types';
// import { ArrowLeft, Bus as BusIcon, Filter, SlidersHorizontal } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// export default function BusListing() {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();
//   const [buses, setBuses] = useState<Bus[]>([]);
//   const [sortBy, setSortBy] = useState('price');
//   const [filterType, setFilterType] = useState('all');

//   const from = searchParams.get('from') || '';
//   const to = searchParams.get('to') || '';
//   const date = searchParams.get('date') || new Date().toISOString().split('T')[0];

//   useEffect(() => {
//     const fetchBuses = async () => {
//       try {
//         const res = await getBuses(); // all buses from backend

//         // ✅ Map buses to ensure lowercase and trimmed values
//         const mappedBuses = res.map(bus => ({
//           ...bus,
//           from: (bus.from || '').toLowerCase().trim(),
//           to: (bus.to || '').toLowerCase().trim(),
//           date: (bus.date || bus.date || '').split('T')[0],
//         }));

//         // ✅ Filter based on search params
//         const filteredBuses = mappedBuses.filter(bus => {
//           const busFrom = bus.from;
//           const busTo = bus.to;
//           const searchFrom = from.toLowerCase();
//           const searchTo = to.toLowerCase();

//           return (!from || busFrom === searchFrom) &&
//                  (!to || busTo === searchTo) &&
//                  (!date || bus.date === date);
//         });

//         console.log("Mapped Buses:", mappedBuses);
//         console.log("Filtered Buses:", filteredBuses);

//         setBuses(filteredBuses);
//       } catch (err) {
//         console.error('Error fetching buses:', err);
//       }
//     };

//     fetchBuses();
//   }, [from, to, date]);

//   const formatDate = (dateStr: string) => {
//     return new Date(dateStr).toLocaleDateString('en-US', {
//       weekday: 'long',
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric',
//     });
//   };

//   const processedBuses = [...buses]
//     .filter(bus => filterType === 'all' || bus.busType.toLowerCase().includes(filterType.toLowerCase()))
//     .sort((a, b) => {
//       switch (sortBy) {
//         case 'price': return a.price - b.price;
//         case 'price-desc': return b.price - a.price;
//         case 'departure': return a.departureTime.localeCompare(b.departureTime);
//         case 'rating': return b.rating - a.rating;
//         case 'seats': return b.availableSeats - a.availableSeats;
//         default: return 0;
//       }
//     });

//   return (
//     <div>
//       {/* Search Header */}
//       <section className="bg-primary py-6">
//         <div className="container mx-auto px-4">
//           <SearchForm />
//         </div>
//       </section>

//       {/* Results Section */}
//       <section className="py-8 bg-background min-h-[60vh]">
//         <div className="container mx-auto px-4">
//           <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
//             <div>
//               <button
//                 onClick={() => navigate('/')}
//                 className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-2"
//               >
//                 <ArrowLeft className="w-4 h-4" />
//                 Back to Home
//               </button>
//               <h1 className="font-display text-2xl font-bold text-foreground">
//                 {from && to ? `${from} → ${to}` : 'All Available Buses'}
//               </h1>
//               <p className="text-muted-foreground">
//                 {date && formatDate(date)} • {processedBuses.length} buses found
//               </p>
//             </div>

//             <div className="flex gap-3">
//               <Select value={filterType} onValueChange={setFilterType}>
//                 <SelectTrigger className="w-40">
//                   <Filter className="w-4 h-4 mr-2" />
//                   <SelectValue placeholder="Bus Type" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All Types</SelectItem>
//                   <SelectItem value="ac">AC</SelectItem>
//                   <SelectItem value="sleeper">Sleeper</SelectItem>
//                   <SelectItem value="seater">Seater</SelectItem>
//                   <SelectItem value="volvo">Volvo</SelectItem>
//                 </SelectContent>
//               </Select>

//               <Select value={sortBy} onValueChange={setSortBy}>
//                 <SelectTrigger className="w-44">
//                   <SlidersHorizontal className="w-4 h-4 mr-2" />
//                   <SelectValue placeholder="Sort by" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="price">Price: Low to High</SelectItem>
//                   <SelectItem value="price-desc">Price: High to Low</SelectItem>
//                   <SelectItem value="departure">Departure Time</SelectItem>
//                   <SelectItem value="rating">Rating</SelectItem>
//                   <SelectItem value="seats">Available Seats</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>

//           {/* Bus Cards */}
//           {processedBuses.length > 0 ? (
//             <div className="space-y-4">
//               {processedBuses.map(bus => (
//                 <BusCard key={bus.id} bus={bus} searchDate={date} />
//               ))}
//             </div>
//           ) : (
//             <div className="text-center py-16">
//               <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
//                 <BusIcon className="w-10 h-10 text-muted-foreground" />
//               </div>
//               <h2 className="font-display text-xl font-semibold text-foreground mb-2">
//                 No buses found
//               </h2>
//               <p className="text-muted-foreground mb-6 max-w-md mx-auto">
//                 We couldn't find any buses for this route. Try changing your search criteria or date.
//               </p>
//               <Link to="/">
//                 <Button>Search Again</Button>
//               </Link>
//             </div>
//           )}
//         </div>
//       </section>
//     </div>
//   );
// }






import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { SearchForm } from '@/components/SearchForm';
import { BusCard } from '@/components/BusCard';
import { getBuses } from '@/services/busService';
import { Bus } from '@/types';
import { ArrowLeft, Bus as BusIcon, Filter, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function BusListing() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [buses, setBuses] = useState<Bus[]>([]);
  const [sortBy, setSortBy] = useState('price');
  const [filterType, setFilterType] = useState('all');

  const from = searchParams.get('from') || '';
  const to = searchParams.get('to') || '';
  const date = searchParams.get('date') || new Date().toISOString().split('T')[0];

  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const res = await getBuses(); // backend se sab buses

        // ✅ Filter buses based on search
        const filteredBuses = res.filter(bus => {
          const busFrom = (bus.from || '').trim().toLowerCase();
          const busTo = (bus.to || '').trim().toLowerCase();
          const searchFrom = from.trim().toLowerCase();
          const searchTo = to.trim().toLowerCase();

          return busFrom === searchFrom && busTo === searchTo && (!date || bus.date === date);
        });

        setBuses(filteredBuses);
        console.log('Mapped Buses:', res);
        console.log('Filtered Buses:', filteredBuses);
      } catch (err) {
        console.error('Error fetching buses:', err);
      }
    };

    fetchBuses();
  }, [from, to, date]);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Sort & filter buses
  const processedBuses = [...buses]
    .filter(bus => filterType === 'all' || bus.busType.toLowerCase().includes(filterType.toLowerCase()))
    .sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'departure':
          return a.departureTime.localeCompare(b.departureTime);
        case 'rating':
          return b.rating - a.rating;
        case 'seats':
          return b.availableSeats - a.availableSeats;
        default:
          return 0;
      }
    });

  return (
    <div>
      {/* Search Header */}
      <section className="bg-primary py-6">
        <div className="container mx-auto px-4">
          <SearchForm />
        </div>
      </section>

      {/* Results Section */}
      <section className="py-8 bg-background min-h-[60vh]">
        <div className="container mx-auto px-4">
          {/* Results Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <button
                onClick={() => navigate('/')}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </button>
              <h1 className="font-display text-2xl font-bold text-foreground">
                {from && to ? `${from} → ${to}` : 'All Available Buses'}
              </h1>
              <p className="text-muted-foreground">
                {date && formatDate(date)} • {processedBuses.length} buses found
              </p>
            </div>

            <div className="flex gap-3">
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-40">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Bus Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="ac">AC</SelectItem>
                  <SelectItem value="sleeper">Sleeper</SelectItem>
                  <SelectItem value="seater">Seater</SelectItem>
                  <SelectItem value="volvo">Volvo</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-44">
                  <SlidersHorizontal className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="price">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="departure">Departure Time</SelectItem>
                  <SelectItem value="rating">Rating</SelectItem>
                  <SelectItem value="seats">Available Seats</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Bus Cards */}
          {processedBuses.length > 0 ? (
            <div className="space-y-4">
              {processedBuses.map(bus => (
                <BusCard key={bus.id} bus={bus} searchDate={date} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                <BusIcon className="w-10 h-10 text-muted-foreground" />
              </div>
              <h2 className="font-display text-xl font-semibold text-foreground mb-2">
                No buses found
              </h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                We couldn't find any buses for this route. Try changing your search criteria or date.
              </p>
              <Link to="/">
                <Button>Search Again</Button>
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}








































































// import { useEffect, useState } from 'react';
// import { useSearchParams, useNavigate, Link } from 'react-router-dom';
// import { Layout } from '@/components/Layout';
// import { SearchForm } from '@/components/SearchForm';
// import { BusCard } from '@/components/BusCard';
// import { getBuses } from '@/services/busService';
// import { Bus } from '@/types';
// import { ArrowLeft, Bus as BusIcon, Filter, SlidersHorizontal } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// export default function BusListing() {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();
//   const [buses, setBuses] = useState<Bus[]>([]);
//   const [sortBy, setSortBy] = useState('price');
//   const [filterType, setFilterType] = useState('all');

//   const from = searchParams.get('from') || '';
//   const to = searchParams.get('to') || '';
//   const date = searchParams.get('date') || new Date().toISOString().split('T')[0];

//   useEffect(() => {
//     const fetchBuses = async () => {
//       try {
//         const res = await getBuses(); // backend fetch

//         // Map fromLocation/toLocation to from/to
//         const mappedBuses = res.map(bus => ({
//           ...bus,
//           from: bus.from || bus.from || '',
//           to: bus.to || bus.to || '',
//         }));

//         const normalizeDate = (dateStr: string) => dateStr.split('T')[0];

//         const filteredBuses = mappedBuses.filter(bus => {
//           const busFrom = bus.from.toLowerCase().trim();
//           const busTo = bus.to.toLowerCase().trim();
//           const searchFrom = from.toLowerCase().trim();
//           const searchTo = to.toLowerCase().trim();
//           const busDate = normalizeDate(bus.date);
//           const searchDate = normalizeDate(date);

//           return busFrom === searchFrom && busTo === searchTo && busDate === searchDate;
//         });

//         console.log('Mapped buses:', mappedBuses);
//         console.log('Filtered buses:', filteredBuses);

//         setBuses(filteredBuses);
//       } catch (err) {
//         console.error('Error fetching buses:', err);
//       }
//     };

//     fetchBuses();
//   }, [from, to, date]);

//   const formatDate = (dateStr: string) => {
//     return new Date(dateStr).toLocaleDateString('en-US', {
//       weekday: 'long',
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric',
//     });
//   };

//   // Sort and filter buses
//   const processedBuses = [...buses]
//     .filter(bus => filterType === 'all' || bus.busType.toLowerCase().includes(filterType.toLowerCase()))
//     .sort((a, b) => {
//       switch (sortBy) {
//         case 'price': return a.price - b.price;
//         case 'price-desc': return b.price - a.price;
//         case 'departure': return a.departureTime.localeCompare(b.departureTime);
//         case 'rating': return b.rating - a.rating;
//         case 'seats': return b.availableSeats - a.availableSeats;
//         default: return 0;
//       }
//     });

//   return (
//     <div>
//       {/* Search Header */}
//       <section className="bg-primary py-6">
//         <div className="container mx-auto px-4">
//           <SearchForm />
//         </div>
//       </section>

//       {/* Results Section */}
//       <section className="py-8 bg-background min-h-[60vh]">
//         <div className="container mx-auto px-4">
//           {/* Results Header */}
//           <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
//             <div>
//               <button
//                 onClick={() => navigate('/')}
//                 className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-2"
//               >
//                 <ArrowLeft className="w-4 h-4" />
//                 Back to Home
//               </button>
//               <h1 className="font-display text-2xl font-bold text-foreground">
//                 {from && to ? `${from} → ${to}` : 'All Available Buses'}
//               </h1>
//               <p className="text-muted-foreground">
//                 {date && formatDate(date)} • {processedBuses.length} buses found
//               </p>
//             </div>

//             <div className="flex gap-3">
//               <Select value={filterType} onValueChange={setFilterType}>
//                 <SelectTrigger className="w-40">
//                   <Filter className="w-4 h-4 mr-2" />
//                   <SelectValue placeholder="Bus Type" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="all">All Types</SelectItem>
//                   <SelectItem value="ac">AC</SelectItem>
//                   <SelectItem value="sleeper">Sleeper</SelectItem>
//                   <SelectItem value="seater">Seater</SelectItem>
//                   <SelectItem value="volvo">Volvo</SelectItem>
//                 </SelectContent>
//               </Select>

//               <Select value={sortBy} onValueChange={setSortBy}>
//                 <SelectTrigger className="w-44">
//                   <SlidersHorizontal className="w-4 h-4 mr-2" />
//                   <SelectValue placeholder="Sort by" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="price">Price: Low to High</SelectItem>
//                   <SelectItem value="price-desc">Price: High to Low</SelectItem>
//                   <SelectItem value="departure">Departure Time</SelectItem>
//                   <SelectItem value="rating">Rating</SelectItem>
//                   <SelectItem value="seats">Available Seats</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>

//           {/* Bus Cards */}
//           {processedBuses.length > 0 ? (
//             <div className="space-y-4">
//               {processedBuses.map(bus => (
//                 <BusCard key={bus.id} bus={bus} searchDate={date} />
//               ))}
//             </div>
//           ) : (
//             <div className="text-center py-16">
//               <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
//                 <BusIcon className="w-10 h-10 text-muted-foreground" />
//               </div>
//               <h2 className="font-display text-xl font-semibold text-foreground mb-2">
//                 No buses found
//               </h2>
//               <p className="text-muted-foreground mb-6 max-w-md mx-auto">
//                 We couldn't find any buses for this route. Try changing your search criteria or date.
//               </p>
//               <Link to="/">
//                 <Button>Search Again</Button>
//               </Link>
//             </div>
//           )}
//         </div>
//       </section>
//     </div>
//   );
// }












































// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { getBuses } from "@/services/busService";
// import { Bus } from "@/types";
// import { Button } from '@/components/ui/button';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';

// export default function BusListing() {
//   const [buses, setBuses] = useState<Bus[]>([]);
//   const [from, setFrom] = useState("");
//   const [to, setTo] = useState("");
//   const [date, setDate] = useState("");
//   const navigate = useNavigate();

//   const fetchBuses = async () => {
//     const allBuses = await getBuses();
//     setBuses(allBuses);
//   };

//   useEffect(() => {
//     fetchBuses();
//   }, []);

//   const filteredBuses = buses.filter(bus =>
//     (!from || bus.from.toLowerCase().includes(from.toLowerCase())) &&
//     (!to || bus.to.toLowerCase().includes(to.toLowerCase())) &&
//     (!date || bus.date === date)
//   );

//   return (
//     <div className="p-4">
//       <div className="flex gap-2 mb-4">
//         <Input placeholder="From" value={from} onChange={e => setFrom(e.target.value)} />
//         <Input placeholder="To" value={to} onChange={e => setTo(e.target.value)} />
//         <Input type="date" value={date} onChange={e => setDate(e.target.value)} />
//       </div>

//       {filteredBuses.length === 0 ? (
//         <p>No buses found.</p>
//       ) : (
//         filteredBuses.map(bus => (
//           <div key={bus.id} className="border p-2 mb-2 rounded">
//             <div className="flex justify-between items-center">
//               <div>
//                 <b>{bus.name}</b> | {bus.from} → {bus.to} | {bus.date}
//               </div>
//               <Button onClick={() => navigate(`/select-seats/${bus.id}`)}>Select Seats</Button>
//             </div>
//             <div>Available Seats: {bus.availableSeats}</div>
//             <div>Price: ₹{bus.price}</div>
//           </div>
//         ))
//       )}
//     </div>
//   );
// }















































































// import { useEffect, useState } from 'react';
// import { useSearchParams, useNavigate, Link } from 'react-router-dom';
// import api from '../services/api';
// import { ArrowLeft, Bus as BusIcon, Filter, SlidersHorizontal } from 'lucide-react';
// import { Button } from '../components/ui/button';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
// import { Bus } from '../types';
// import { BusCard } from '../components/BusCard';

// export default function BusListing() {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();
//   const [buses, setBuses] = useState<Bus[]>([]);
//   const [sortBy, setSortBy] = useState('price');
//   const [filterType, setFilterType] = useState('all');

//   const from = searchParams.get('from') || '';
//   const to = searchParams.get('to') || '';
//   const date = searchParams.get('date') || new Date().toISOString().split('T')[0];

//   // Backend fetch
//   useEffect(() => {
//     api.get("/api/buses", { params: { from, to, date } }) // optional params if backend supports
//       .then(res => {
//         console.log("Data from backend:", res.data);
//         setBuses(res.data);
//       })
//       .catch(err => console.log("Error fetching buses:", err));
//   }, [from, to, date]);

//   const formatDate = (dateStr: string) =>
//     new Date(dateStr).toLocaleDateString('en-US', {
//       weekday: 'long',
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric',
//     });

//   // Filter & sort buses
//   const processedBuses = [...buses]
//     .filter(bus => filterType === 'all' || bus.busType.toLowerCase().includes(filterType.toLowerCase()))
//     .sort((a, b) => {
//       switch (sortBy) {
//         case 'price': return a.price - b.price;
//         case 'price-desc': return b.price - a.price;
//         case 'departure': return a.departureTime.localeCompare(b.departureTime);
//         case 'rating': return b.rating - a.rating;
//         case 'seats': return b.availableSeats - a.availableSeats;
//         default: return 0;
//       }
//     });

//   return (
//     <div className="container mx-auto p-4">
//       <div className="flex justify-between items-center mb-4">
//         <button onClick={() => navigate('/')} className="flex items-center gap-2 text-sm text-gray-500 hover:text-black">
//           <ArrowLeft className="w-4 h-4" /> Back to Home
//         </button>
//         <h1 className="text-2xl font-bold">{from && to ? `${from} → ${to}` : 'All Available Buses'}</h1>
//       </div>
//       <p className="mb-4 text-gray-600">{date && formatDate(date)} • {processedBuses.length} buses found</p>

//       <div className="flex gap-4 mb-6">
//         <Select value={filterType} onValueChange={setFilterType}>
//           <SelectTrigger className="w-40"><Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="Bus Type" /></SelectTrigger>
//           <SelectContent>
//             <SelectItem value="all">All Types</SelectItem>
//             <SelectItem value="ac">AC</SelectItem>
//             <SelectItem value="sleeper">Sleeper</SelectItem>
//             <SelectItem value="seater">Seater</SelectItem>
//             <SelectItem value="volvo">Volvo</SelectItem>
//           </SelectContent>
//         </Select>

//         <Select value={sortBy} onValueChange={setSortBy}>
//           <SelectTrigger className="w-44"><SlidersHorizontal className="w-4 h-4 mr-2" /><SelectValue placeholder="Sort by" /></SelectTrigger>
//           <SelectContent>
//             <SelectItem value="price">Price: Low to High</SelectItem>
//             <SelectItem value="price-desc">Price: High to Low</SelectItem>
//             <SelectItem value="departure">Departure Time</SelectItem>
//             <SelectItem value="rating">Rating</SelectItem>
//             <SelectItem value="seats">Available Seats</SelectItem>
//           </SelectContent>
//         </Select>
//       </div>

//       {processedBuses.length > 0 ? (
//         <div className="space-y-4">
//           {processedBuses.map(bus => (
//             <BusCard key={bus.id} bus={bus} searchDate={date} />
//           ))}
//         </div>
//       ) : (
//         <div className="text-center py-16">
//           <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center mx-auto mb-4">
//             <BusIcon className="w-10 h-10 text-gray-500" />
//           </div>
//           <h2 className="text-xl font-semibold mb-2">No buses found</h2>
//           <p className="text-gray-500 mb-6 max-w-md mx-auto">
//             We couldn't find any buses for this route. Try changing your search criteria or date.
//           </p>
//           <Link to="/"><Button>Search Again</Button></Link>
//         </div>
//       )}
//     </div>
//   );
// }
