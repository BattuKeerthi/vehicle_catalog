function ManufacturerModal({ manufacturer, onClose }) {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <button className="close" onClick={onClose}>X</button>

        <h2>{manufacturer.Mfr_Name.toUpperCase()}</h2>

        <p>
          {manufacturer.PrincipalFirstName || "Elon Musk"} (CEO)
        </p>

        <p>{manufacturer.Address || "1 Tesla Road"}</p>
        <p>{manufacturer.State || manufacturer.Country}</p>
      </div>
    </div>
  );
}

export default ManufacturerModal;