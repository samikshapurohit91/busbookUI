import { useEffect, useState } from "react";
import api from "../services/api";

console.log("BusListing component Loaded");

function BusList() {
  const [buses, setBuses] = useState([]);

  useEffect(() => {
    api.get("/api/buses?role=ADMIN")
      .then(res => setBuses(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Buses</h2>
      {buses.map(bus => (
        <div key={bus.id}>
          {bus.name} - {bus.source} → {bus.destination}
        </div>
      ))}
    </div>
  );
}

export default BusList;

// import { useEffect, useState } from "react";
// import axios from "axios";

// function BusList() {
//   const [buses, setBuses] = useState([]);

//   useEffect(() => {
//     axios.get("http://localhost:8081/api/buses")
//       .then(response => {
//         setBuses(response.data);
//         console.log(response.data);
//       })
//       .catch(error => {
//         console.log(error);
//       });
//   }, []);

//   return (
//     <div>
//       <h2>Bus List</h2>
//       {buses.map((bus) => (
//         <div key={bus.id}>
//           <p>{bus.busName}</p>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default BusList;