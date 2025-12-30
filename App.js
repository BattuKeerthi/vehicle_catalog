import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ManufacturerTable from "./components/ManufacturerTable";
import ManufacturerModal from "./components/ManufacturerModal";
import "./App.css";

function App() {
  const [manufacturers, setManufacturers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [vehicleType, setVehicleType] = useState("All");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch(
      "https://vpic.nhtsa.dot.gov/api/vehicles/getallmanufacturers?format=json"
    )
      .then((res) => res.json())
      .then((data) => {
        const clean = data.Results.filter(
          (m) =>
            m.Mfr_Name &&
            m.Country &&
            m.VehicleTypes &&
            m.VehicleTypes.length > 0
        );
        setManufacturers(clean);
        setFiltered(clean);
      });
  }, []);

  useEffect(() => {
    let data = manufacturers;

    if (search) {
      data = data.filter((m) =>
        m.Mfr_Name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (vehicleType !== "All") {
      data = data.filter((m) =>
        m.VehicleTypes.some((v) => v.Name === vehicleType)
      );
    }

    setFiltered(data);
  }, [search, vehicleType, manufacturers]);

  return (
    <div className="container">
      <Navbar
        manufacturers={manufacturers}
        search={search}
        setSearch={setSearch}
        vehicleType={vehicleType}
        setVehicleType={setVehicleType}
      />

      <ManufacturerTable
        data={filtered}
        onRowClick={setSelected}
      />

      {selected && (
        <ManufacturerModal
          manufacturer={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

export default App;