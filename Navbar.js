import React from "react";

function Navbar({
  manufacturers,
  search,
  setSearch,
  vehicleType,
  setVehicleType,
}) {
  const types = [
    "All",
    ...new Set(
      manufacturers.flatMap((m) =>
        m.VehicleTypes.map((v) => v.Name)
      )
    ),
  ];

  return (
    <div className="navbar">
      <h1>VEHICLE MANUFACTURERS</h1>

      <div className="nav-controls">
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={vehicleType}
          onChange={(e) => setVehicleType(e.target.value)}
        >
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default Navbar;