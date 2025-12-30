function ManufacturerTable({ data, onRowClick }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Country</th>
          <th>Type</th>
        </tr>
      </thead>
      <tbody>
        {data.map((m) => (
          <tr key={m.Mfr_ID} onClick={() => onRowClick(m)}>
            <td>{m.Mfr_Name}</td>
            <td>{m.Country}</td>
            <td>{m.VehicleTypes[0].Name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ManufacturerTable;